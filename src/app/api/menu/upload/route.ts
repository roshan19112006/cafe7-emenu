import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/auth';
import { supabaseAdmin, isSupabaseConfigured, hasSupabaseServiceRole, sanitizeSupabaseError } from '@/lib/supabase';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const admin = getAuthenticatedAdmin(req);
  if (!admin) {
    return NextResponse.json(
      { error: 'Unauthorized: Admin privileges required' },
      { status: 401 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No image file provided' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileExt = file.name.split('.').pop() || 'jpg';
    const cleanFileName = `cafe7_${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
    const contentType = file.type || 'image/jpeg';

    // 1. If Supabase is configured, upload to 'menu-images' bucket (requires SUPABASE_SERVICE_ROLE_KEY)
    if (isSupabaseConfigured) {
      if (!hasSupabaseServiceRole || !supabaseAdmin) {
        return NextResponse.json(
          { error: 'Supabase Storage blocked: SUPABASE_SERVICE_ROLE_KEY environment variable is missing.' },
          { status: 500 }
        );
      }
      let { error: uploadError } = await supabaseAdmin.storage
        .from('menu-images')
        .upload(cleanFileName, buffer, {
          contentType,
          upsert: true,
        });

      if (uploadError) {
        await supabaseAdmin.storage.createBucket('menu-images', { public: true }).catch(() => {});
        const retry = await supabaseAdmin.storage
          .from('menu-images')
          .upload(cleanFileName, buffer, {
            contentType,
            upsert: true,
          });
        uploadError = retry.error;
      }

      if (uploadError) {
        return NextResponse.json(
          { error: `Supabase Storage upload failed: ${sanitizeSupabaseError(uploadError.message)}` },
          { status: 500 }
        );
      }

      const { data } = supabaseAdmin.storage
        .from('menu-images')
        .getPublicUrl(cleanFileName);

      if (data && data.publicUrl) {
        return NextResponse.json({
          success: true,
          url: data.publicUrl,
          filename: cleanFileName,
        });
      }
    }

    // 2. If running in Vercel serverless without Supabase Storage, return inline Base64 data URL
    if (process.env.VERCEL) {
      const base64Data = buffer.toString('base64');
      const dataUri = `data:${contentType};base64,${base64Data}`;
      return NextResponse.json({
        success: true,
        url: dataUri,
        filename: cleanFileName,
        note: 'Saved as optimized data URI. Connect Supabase Storage for cloud CDN delivery.',
      });
    }

    // 3. Local filesystem upload (stored in data/uploads and served via /api/uploads for live availability)
    const uploadsDir = path.join(process.cwd(), 'data', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const filePath = path.join(uploadsDir, cleanFileName);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/api/uploads/${cleanFileName}`;
    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename: cleanFileName,
    });
  } catch (err: any) {
    console.error('Image upload error:', err);
    return NextResponse.json(
      { error: err.message || 'Image upload failed' },
      { status: 500 }
    );
  }
}
