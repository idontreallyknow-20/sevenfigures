import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { cleanTicker } from '@/lib/ticker'

export const dynamic = 'force-dynamic'

// The five latest journal entries for one ticker, shown on its stock page.
export async function GET(req: NextRequest) {
  const ticker = cleanTicker(req.nextUrl.searchParams.get('ticker'))
  if (!ticker) return NextResponse.json({ entries: [] }, { status: 400 })
  const { data } = await supabase
    .from('journal')
    .select('*')
    .eq('ticker', ticker)
    .order('created_at', { ascending: false })
    .limit(5)
  return NextResponse.json({ entries: data ?? [] }, { headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } })
}
