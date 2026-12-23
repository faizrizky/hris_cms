/**
 * Mengisi CMS dengan halaman Sigi (beranda, rekrutmen, hris, mobile-app, harga, legal) dan mengganti
 * nama "HRIS" menjadi "Sigi" pada konten lama. Menimpa layout halaman tersebut.
 *
 *   npm run seed:sigi
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import config from '@payload-config'
import { getPayload, type Payload, type RequestContext } from 'payload'

import * as c from './content'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const context: RequestContext = { disableRevalidate: true, disableAudit: true }

type Data = Record<string, unknown>

const texts = (items: readonly string[]) => items.map((text) => ({ text }))
const button = (label: string, href: string, style: 'fill' | 'stroke' = 'fill') => ({
  label,
  href,
  style,
})

const cta = (
  eyebrow: string,
  title: string,
  description: string,
  label: string,
  href: string,
): Data => ({
  blockType: 'sigiCta',
  eyebrow,
  header: { title, description },
  buttons: [button(label, href)],
  whatsappMessage: `Halo tim Sigi, saya ingin menjadwalkan demo (${eyebrow}).`,
})

const hero = (data: Data): Data => ({ blockType: 'sigiHero', ...data })

// Not every list has every field (ATS breakdowns have no audience).
type CaseSource = Partial<
  Record<
    'audience' | 'problemTitle' | 'problem' | 'benefitTitle' | 'benefit' | 'featureTitle',
    string
  >
> & {
  features: readonly string[]
}

const cases = <T extends CaseSource>(source: readonly T[], extra: (item: T) => Data) =>
  source.map((item) => ({
    audience: item.audience,
    problemTitle: item.problemTitle,
    problem: item.problem,
    benefitTitle: item.benefitTitle,
    benefit: item.benefit,
    featureTitle: item.featureTitle,
    features: texts(item.features),
    ...extra(item),
  }))

const plans = () => ({
  blockType: 'sigiPlans',
  anchor: 'harga',
  header: {
    eyebrow: 'Harga',
    title: 'Paket sesuai kebutuhan',
    description:
      'Pilih satu produk untuk mulai, atau satukan Sigi ATS, Sigi HR, dan Sigi Mobile dalam satu paket Suite.',
  },
  plans: c.UNIFIED_PLANS.map((p) => ({
    name: p.name,
    badge: p.badge,
    price: p.price,
    unit: p.unit,
    description: p.desc,
    features: texts(p.features),
    isHighlighted: p.highlight,
    ctaLabel: p.ctaLabel,
    ctaHref: p.ctaHref,
  })),
  footnote:
    'Tersedia paket Enterprise (500+ karyawan / 2.000+ CV/bln) dan diskon 15% untuk pembayaran tahunan. CV duplikat atau file rusak tidak memotong kuota.',
})

async function media(payload: Payload, file: string, alt: string): Promise<number> {
  const found = await payload.find({
    collection: 'media',
    where: { alt: { equals: alt } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  if (found.docs[0]) return found.docs[0].id
  const created = await payload.create({
    collection: 'media',
    data: { alt },
    filePath: path.join(dirname, 'screens', file),
    overrideAccess: true,
    context,
  })
  return created.id
}

async function buildPages(payload: Payload) {
  const face = await media(payload, 'mobile-face-recognition.webp', 'Sigi Mobile: verifikasi wajah')
  const home = await media(payload, 'mobile-home.webp', 'Sigi Mobile: beranda pengajuan')
  const approvals = await media(payload, 'mobile-approvals.webp', 'Sigi Mobile: kotak persetujuan')
  const dashboard = await media(
    payload,
    'sigi-ats-dashboard.png',
    'Sigi ATS: daftar kandidat dan screening',
  )
  const bgc = await media(payload, 'sigi-bgc-overview.png', 'Sigi ATS: hasil Background Check')
  const phones: Record<string, number> = { 'face-recognition': face, home, approvals }
  const phoneFor = (src: string) => phones[src.replace(/.*mobile-|\.webp$/g, '')]

  const faq: Data = {
    blockType: 'faq',
    anchor: 'faq',
    header: { title: 'Pertanyaan umum' },
    items: c.HOME_FAQS.map((item) => ({ question: item.q, answer: item.a })),
  }

  const homeLayout: Data[] = [
    hero({
      variant: 'home',
      tone: 'sky',
      eyebrow: 'Sigi ATS · Sigi HR · Sigi Mobile',
      titleLineOne: 'Satu Platform HR,',
      titleLineTwo: 'dari Seleksi hingga Harian.',
      description:
        'Kelola rekrutmen kandidat dengan Sigi ATS, administrasi karyawan di Sigi HR, dan absensi serta approval harian lewat Sigi Mobile — mulai dari modul yang paling Anda butuhkan.',
      buttons: [
        button('Minta demo', '/demo'),
        button('Pelajari selengkapnya', '#tiga-produk', 'stroke'),
      ],
      pills: texts([
        'Hemat 75% waktu sortir CV',
        'Data HR rapi tanpa spreadsheet',
        'Bebas titip absen & Fake GPS',
      ]),
      images: [
        { image: dashboard, label: 'Sigi ATS' },
        { image: bgc, label: 'Sigi HR' },
        { image: home, label: 'Sigi Mobile' },
      ],
      cards: [
        {
          title: 'Selaras UU PDP',
          description: 'Persetujuan kandidat wajib sebelum cek jejak digital.',
          tone: 'cyan',
        },
        {
          title: 'Skor Deterministik',
          description: '9 metrik berbobot jelas, bukan kotak hitam AI.',
          tone: 'sky',
        },
        {
          title: 'Adopsi Modular',
          description: 'Pakai 1 produk dulu atau langsung satu Suite utuh.',
          tone: 'lavender',
        },
        {
          title: 'Privasi Terjaga',
          description: 'Data CV dan karyawan terlindungi hak akses peran.',
          tone: 'peach',
        },
      ],
    }),
    {
      blockType: 'sigiCards',
      variant: 'stats',
      tone: 'white',
      header: {
        eyebrow: 'Validasi Pasar',
        title: 'Masalah rekrutmen, data HR, dan absensi saling terhubung',
      },
      items: c.MARKET_STATS.map((s) => ({
        title: s.value,
        description: `${s.label}. ${s.detail}`,
        note: `Sumber: ${s.source}`,
        tone: 'sky',
      })),
    },
    {
      blockType: 'sigiCards',
      variant: 'products',
      tone: 'white',
      anchor: 'tiga-produk',
      header: {
        eyebrow: 'Ekosistem Sigi',
        title: '3 produk saling terhubung',
        description:
          'Masing-masing dirancang untuk menyelesaikan masalah utama HR dari hulu hingga hilir.',
      },
      items: [
        [
          'Produk 01',
          'Sigi ATS',
          'Screening CV deterministik 9 metrik & Background Check berbasis persetujuan UU PDP.',
          '#sigi-ats',
          'sky',
        ],
        [
          'Produk 02',
          'Sigi HR',
          'Database karyawan, shift, cuti, lembur, slip gaji, ringkasan PPh 21 & BPJS tanpa rumit ERP.',
          '#sigi-hr',
          'lavender',
        ],
        [
          'Produk 03',
          'Sigi Mobile',
          'Absensi wajah, anti-Fake GPS, antrean offline tanpa sinyal, pengajuan & approval di ponsel.',
          '#sigi-mobile',
          'cyan',
        ],
      ].map(([eyebrow, title, description, href, tone]) => ({
        eyebrow,
        title,
        description,
        href,
        tone,
        linkLabel: 'Lihat alur',
      })),
    },
    {
      blockType: 'sigiStory',
      anchor: 'sigi-ats',
      header: {
        eyebrow: 'Produk 01 · Sigi ATS',
        title: 'Saring ratusan CV objektif & cek jejak digital sesuai UU PDP',
        description:
          'Gulir atau klik tiap tahap untuk melihat bagaimana Sigi ATS mengubah tumpukan CV menjadi shortlist kandidat yang transparan.',
      },
      steps: c.STEPS.map((s) => ({ label: s.label, title: s.title, description: s.body })),
      buttons: [button('Detail Sigi ATS', '/rekrutmen')],
    },
    {
      blockType: 'sigiFlow',
      anchor: 'sigi-hr',
      header: {
        eyebrow: 'Produk 02 · Sigi HR',
        title: 'Satu sistem untuk keseharian operasional HR',
        description:
          'Dirancang fokus pada kebutuhan HR non-IT tanpa membebani tim dengan modul akuntansi atau finance ERP.',
      },
      steps: [
        {
          label: '01 · Problem',
          title: 'Data HR tercecer di banyak file',
          description:
            'Database karyawan, jadwal shift, cuti, lembur, dan slip gaji tersebar di spreadsheet — sementara ERP besar terlalu rumit dipakai harian.',
        },
        {
          label: '02 · Solusi',
          title: 'Terpusat & berbasis peran',
          description:
            'Sigi HR merapikan seluruh alur HR harian dalam satu dashboard bersih yang menyesuaikan menu dengan peran HR, manajer, dan karyawan.',
        },
        {
          label: '03 · Ilustrasi Case Study',
          title: 'Kandidat lolos → karyawan aktif',
          description:
            'Saat kandidat diterima di Sigi ATS, profilnya langsung mengalir ke Sigi HR untuk jadwal kerja, absensi, dan slip gaji tanpa input ulang.',
        },
      ],
      note: '23 fitur operasional Sigi HR · Arahkan kursor untuk menjeda',
      rows: [c.SIGI_HR_ROW_1, c.SIGI_HR_ROW_2, c.SIGI_HR_ROW_3].map((row) => ({
        items: row.map((f) => ({ title: f.name, description: f.desc })),
      })),
      buttons: [button('Detail Sigi HR', '/hris')],
    },
    {
      blockType: 'sigiPhones',
      anchor: 'sigi-mobile',
      header: {
        eyebrow: 'Produk 03 · Sigi Mobile',
        title: 'Pengalaman harian karyawan & atasan dalam genggaman',
        description:
          'Dari absen wajah, semua pengajuan, hingga persetujuan dalam satu ketukan — semuanya tersambung langsung ke Sigi HR.',
      },
      items: c.MOBILE_SUBSECTIONS.map((m) => ({
        eyebrow: m.eyebrow,
        title: m.title,
        problem: m.problem,
        solution: m.solution,
        caseStudy: m.caseStudy,
        image: phoneFor(m.img),
        listTitle: m.requests ? 'Semua Pengajuan' : undefined,
        list: m.requests
          ? [
              ['Cuti Online', 'Sisa 12 hari', 'Disetujui'],
              ['Lembur Online', '2 jam · Proyek', 'Menunggu'],
              ['Dinas Luar & WFH', 'Lokasi tervalidasi', 'Aktif'],
              ['Koreksi Absensi', 'Revisi mandiri', 'Diajukan'],
              ['Dokumen Digital', 'Arsip & surat HR', 'Tersedia'],
              ['Slip Gaji & PPh 21', 'BPJS & rincian', 'Siap Unduh'],
            ].map(([title, meta, badge]) => ({ title, meta, badge }))
          : [],
      })),
      buttons: [button('Detail Sigi Mobile', '/mobile-app')],
    },
    plans(),
    faq,
    cta(
      'Siap Mencoba?',
      'Siap lihat langsung cara kerja Sigi ATS, Sigi HR, dan Sigi Mobile?',
      'Jadwalkan demo 20 menit bersama tim kami — mulai dari satu produk atau langsung satu ekosistem utuh.',
      'Minta demo',
      '/demo',
    ),
  ]

  const atsLayout: Data[] = [
    hero({
      variant: 'ats',
      tone: 'sky',
      eyebrow: 'Produk 01 · Sigi ATS',
      titleLineOne: 'Saring CV Objektif,',
      titleLineTwo: 'Verifikasi Lebih Aman.',
      description:
        'Dari daftar kandidat yang sudah di-screen, ringkasan hasil penilaian, hingga Background Check berbasis persetujuan UU PDP — agar tim HR mengambil keputusan lebih cepat dan percaya diri.',
      buttons: [
        button('Minta demo Sigi ATS', '/demo'),
        button('Pelajari selengkapnya', '#kasus', 'stroke'),
      ],
      pills: texts([
        'Daftar kandidat terurut',
        'Alasan skor transparan',
        'BGC wajib consent UU PDP',
      ]),
      images: [
        { image: dashboard, label: 'Daftar Kandidat & Screening' },
        { image: bgc, label: 'Hasil Background Check' },
      ],
    }),
    {
      blockType: 'sigiCases',
      anchor: 'kasus',
      tone: 'sky',
      productLabel: 'Sigi ATS',
      header: {
        eyebrow: 'Bedah Kemampuan Sigi ATS',
        title: 'Setiap masalah HR diterjemahkan menjadi benefit & fitur nyata',
        description:
          'Dirancang untuk orang HR non-IT: fokus pada kejelasan hasil dan kemudahan mengambil keputusan.',
      },
      items: cases(c.ATS_BREAKDOWNS, (item) => ({ visual: item.caseId })),
    },
    cta(
      'Sigi ATS',
      'Siap melihat hasil Sigi ATS pada lowongan nyata Anda?',
      'Jadwalkan demo singkat 20 menit bersama tim kami.',
      'Minta demo Sigi ATS',
      '/demo',
    ),
  ]

  const hrLayout: Data[] = [
    hero({
      variant: 'hr',
      tone: 'lavender',
      eyebrow: 'Produk 02 · Sigi HR',
      titleLineOne: 'Core HRIS Rapi,',
      titleLineTwo: 'Tanpa Rumit ERP.',
      description:
        'Seluruh operasional HR harian — database karyawan, kehadiran, jadwal shift, approval berjenjang, slip gaji, dan penilaian kinerja — dalam satu platform bersih untuk tim HR non-IT.',
      buttons: [
        button('Minta demo Sigi HR', '/demo'),
        button('Pelajari selengkapnya', '#kasus', 'stroke'),
      ],
      pills: texts([
        'Satu sumber data HR',
        'Fokus HR, tanpa ERP rumit',
        'Terhubung Sigi ATS & Mobile',
      ]),
      images: [
        { image: dashboard, label: 'Sigi HR · Dashboard' },
        { image: bgc, label: 'Profil & Verifikasi' },
      ],
    }),
    {
      blockType: 'sigiCases',
      anchor: 'kasus',
      tone: 'lavender',
      productLabel: 'Sigi HR',
      header: {
        eyebrow: '23 Fitur Inti Sigi HR',
        title: 'Setiap tantangan operasional HR diterjemahkan menjadi solusi nyata',
        description:
          'Fokus pada alur ketenagakerjaan utama — tanpa menu akuntansi atau ERP finance yang membingungkan tim.',
      },
      items: cases(c.HRIS_CASES, (item) => ({
        visual: 'card',
        cardTitle: item.cardTitle,
        cardItems: item.cardItems!.map((x) => ({ title: x.title, meta: x.meta, badge: x.status })),
      })),
    },
    cta(
      'Sigi HR',
      'Siap merapikan operasional HR Anda dengan Sigi HR?',
      'Terhubung langsung dengan Sigi ATS dan Sigi Mobile dalam satu ekosistem yang ringan dipakai.',
      'Minta demo Sigi HR',
      '/demo',
    ),
  ]

  const mobileLayout: Data[] = [
    hero({
      variant: 'mobile',
      tone: 'cyan',
      eyebrow: 'Produk 03 · Sigi Mobile',
      titleLineOne: 'Kerja Harian Lebih Mudah,',
      titleLineTwo: 'Langsung dari Ponsel.',
      description:
        'Dirancang untuk karyawan, HR, dan atasan — absensi wajah on-device tanpa menyimpan foto, pengajuan mandiri, approval satu ketukan, slip gaji, hingga pengumuman yang tersambung ke Sigi HR.',
      buttons: [
        button('Minta demo Sigi Mobile', '/demo'),
        button('Pelajari selengkapnya', '#kasus', 'stroke'),
      ],
      pills: texts([
        'Foto wajah tidak disimpan',
        'Tetap jalan tanpa sinyal',
        'Approval cepat dari HP',
      ]),
      images: [{ image: face }, { image: home }, { image: approvals }],
    }),
    {
      blockType: 'sigiCases',
      anchor: 'kasus',
      tone: 'cyan',
      productLabel: 'Sigi Mobile',
      header: {
        eyebrow: 'Alur Utama Karyawan & HR',
        title: 'Setiap kebutuhan ketenagakerjaan harian dalam satu aplikasi',
        description:
          'Fitur utama Sigi Mobile dirancang agar karyawan maupun HR tidak lagi terjebak pekerjaan manual berulang.',
      },
      items: cases(c.MOBILE_CASES, (item) =>
        item.visualType === 'phone'
          ? { visual: 'phone', image: phoneFor(item.img) }
          : {
              visual: 'card',
              cardTitle: item.cardTitle,
              cardItems: item.cardItems!.map((x) => ({
                title: x.title,
                meta: x.meta,
                badge: x.status,
              })),
            },
      ),
    },
    cta(
      'Sigi Mobile',
      'Siap mencoba Sigi Mobile bersama tim Anda?',
      'Tersedia dalam tahap Android Early Access dan terhubung ke ekosistem Sigi HR.',
      'Minta demo Sigi Mobile',
      '/demo',
    ),
  ]

  const cell = (value: boolean | string) =>
    value === true ? 'ya' : value === false ? 'tidak' : value
  const hargaLayout: Data[] = [
    hero({
      variant: 'center',
      tone: 'sky',
      eyebrow: 'Harga',
      titleLineOne: 'Paket sesuai kebutuhan,',
      titleLineTwo: 'skalabel untuk tim Anda.',
      description:
        'Mulai dari Sigi ATS saja, Sigi HR + Sigi Mobile, atau gabungkan seluruhnya dalam Sigi Suite dengan diskon volume otomatis di atas 100 karyawan.',
    }),
    plans(),
    {
      blockType: 'sigiEstimate',
      anchor: 'simulasi',
      header: {
        title: 'Simulasi Harga Sigi HR + Mobile & Sigi Suite',
        description: 'Makin banyak karyawan, makin besar potongan volume otomatis (hingga 20%).',
      },
      plans: [
        { name: 'Sigi HR + Sigi Mobile', monthlyPerEmployee: 19900 },
        { name: 'Sigi Suite (All Bundle)', monthlyPerEmployee: 25000 },
      ],
      buttons: [button('Minta penawaran resmi', '/demo')],
    },
    {
      blockType: 'sigiCompare',
      header: { eyebrow: 'Komparasi Paket', title: 'Bandingkan apa yang Anda dapatkan' },
      columns: texts(['Sigi ATS', 'Sigi HR + Mobile', 'Sigi Suite']),
      groups: c.COMPARISON_GROUPS.map((g) => ({
        title: g.group,
        rows: g.rows.map((r) => ({
          feature: r.feature,
          first: cell(r.ats),
          second: cell(r.hris),
          third: cell(r.suite),
        })),
      })),
    },
    {
      blockType: 'sigiCards',
      variant: 'services',
      tone: 'cyan',
      header: {
        eyebrow: 'Termasuk di Semua Paket',
        title: 'Layanan gratis setiap kali Anda memilih paket Sigi mana pun',
        description: 'Tidak ada biaya setup tersembunyi.',
      },
      items: c.FREE_INCLUDED_SERVICES.map((s) => ({
        title: s.title,
        description: s.desc,
        tone: 'white',
      })),
    },
    cta(
      'Enterprise',
      'Butuh penawaran khusus atau paket Enterprise?',
      'Diskusikan jumlah karyawan, volume rekrutmen, dan target diskon volume bersama tim kami.',
      'Minta demo & penawaran',
      '/demo',
    ),
  ]

  const { contact } = await payload.findGlobal({
    slug: 'site-settings',
    depth: 0,
    overrideAccess: true,
  })
  const withOwnerEmail = (sections: unknown[]) =>
    JSON.parse(
      JSON.stringify(sections).replaceAll('halo@sigihr.tech', contact?.email || 'halo@sigihr.tech'),
    )

  const legal = (title: string, sections: unknown[]): Data[] => [
    { blockType: 'hero', variant: 'page', title, visual: { kind: 'shield', accessory: 'shield' } },
    { blockType: 'textSections', sections: withOwnerEmail(sections) },
  ]

  return [
    {
      slug: 'home',
      title: 'Beranda',
      layout: homeLayout,
      description:
        'Sigi ATS, Sigi HR, dan Sigi Mobile: rekrutmen, HRIS, dan absensi dalam satu platform.',
    },
    {
      slug: 'rekrutmen',
      title: 'Sigi ATS',
      layout: atsLayout,
      description: 'Screening CV objektif dan Background Check sesuai UU PDP.',
    },
    {
      slug: 'hris',
      title: 'Sigi HR',
      layout: hrLayout,
      description: 'Database karyawan, kehadiran, approval, dan slip gaji untuk tim HR.',
    },
    {
      slug: 'mobile-app',
      title: 'Sigi Mobile',
      layout: mobileLayout,
      description: 'Absensi wajah, pengajuan, dan approval dari ponsel.',
    },
    {
      slug: 'harga',
      title: 'Harga',
      layout: hargaLayout,
      description: 'Paket dan simulasi biaya Sigi ATS, Sigi HR + Mobile, dan Sigi Suite.',
    },
    {
      slug: 'privasi',
      title: 'Kebijakan Privasi',
      layout: legal('Kebijakan Privasi', c.PRIVACY_SECTIONS),
      description: 'Kebijakan privasi Sigi sesuai UU PDP.',
    },
    {
      slug: 'syarat-ketentuan',
      title: 'Syarat dan Ketentuan',
      layout: legal('Syarat dan Ketentuan', c.TERMS_SECTIONS),
      description: 'Syarat dan ketentuan layanan Sigi.',
    },
  ]
}

/** Mengganti kata "HRIS" sebagai nama produk di konten lama. */
function rename<T>(value: T): T {
  if (typeof value === 'string') return value.replace(/\bHRIS\b/g, 'Sigi') as T
  if (Array.isArray(value)) return value.map(rename) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        /url|href|slug|email|filename/i.test(key) ? item : rename(item),
      ]),
    ) as T
  }
  return value
}

async function renameExisting(payload: Payload) {
  for (const collection of ['pages', 'features', 'solutions'] as const) {
    const { docs } = await payload.find({ collection, limit: 200, depth: 0, overrideAccess: true })
    for (const doc of docs) {
      const { id, createdAt: _c, updatedAt: _u, ...data } = doc as unknown as Data & { id: number }
      const next = rename(data)
      if (JSON.stringify(next) === JSON.stringify(data)) continue
      await payload.update({ collection, id, data: next as never, overrideAccess: true, context })
      payload.logger.info(`${collection} ${id}: nama diganti.`)
    }
  }
}

async function updateGlobals(payload: Payload) {
  const logo = await media(payload, 'sigi-mark.png', 'Logo Sigi')
  const settings = await payload.findGlobal({
    slug: 'site-settings',
    depth: 0,
    overrideAccess: true,
  })
  await payload.updateGlobal({
    slug: 'site-settings',
    overrideAccess: true,
    context,
    data: {
      siteName: 'Sigi',
      siteDescription:
        'Rekrutmen AI, Background Check sesuai UU PDP, HRIS, dan aplikasi karyawan dalam satu platform.',
      logo,
      // Email dan telepon yang sudah diisi pemilik tidak ditimpa.
      contact: {
        ...settings.contact,
        whatsappNumber:
          settings.contact?.whatsappNumber || settings.contact?.phone?.replace(/^0/, '62'),
      },
      emailNotifications: { ...settings.emailNotifications, fromName: 'Sigi Website' },
    },
  })
  await payload.updateGlobal({
    slug: 'navigation',
    overrideAccess: true,
    context,
    data: {
      featuresLabel: 'Fitur',
      solutionsLabel: 'Solusi',
      links: [
        { label: 'Sigi ATS', href: '/rekrutmen', visible: true },
        { label: 'Sigi HR', href: '/hris', visible: true },
        { label: 'Sigi Mobile', href: '/mobile-app', visible: true },
        { label: 'Harga', href: '/harga', visible: true },
        { label: 'Tools', href: '/tools', visible: true },
      ],
      cta: { label: 'Minta demo', href: '/demo' },
    },
  })
  await payload.updateGlobal({
    slug: 'footer',
    overrideAccess: true,
    context,
    data: {
      description:
        'Rekrutmen AI, Background Check UU PDP, Core HRIS, dan aplikasi mobile untuk perusahaan Indonesia.',
      columns: [
        {
          title: 'Produk',
          links: [
            { label: 'Sigi ATS', href: '/rekrutmen' },
            { label: 'Sigi HR', href: '/hris' },
            { label: 'Sigi Mobile', href: '/mobile-app' },
            { label: 'Fitur', href: '/fitur' },
            { label: 'Solusi', href: '/solusi' },
            { label: 'Harga', href: '/harga' },
          ],
        },
        {
          title: 'Perusahaan',
          links: [
            { label: 'Tools gratis', href: '/tools' },
            { label: 'Minta demo', href: '/demo' },
            { label: 'Privasi', href: '/privasi' },
            { label: 'Syarat dan ketentuan', href: '/syarat-ketentuan' },
          ],
        },
      ],
      copyright: '© {year} Sigi.',
    },
  })
}

async function main() {
  const payload = await getPayload({ config })
  await renameExisting(payload)
  for (const page of await buildPages(payload)) {
    const found = await payload.find({
      collection: 'pages',
      where: { slug: { equals: page.slug } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })
    const data = {
      title: page.title,
      slug: page.slug,
      layout: page.layout as never,
      meta: {
        title:
          page.slug === 'home' ? 'Rekrutmen, HRIS, dan absensi dalam satu platform' : page.title,
        description: page.description,
      },
      _status: 'published' as const,
    }
    if (found.docs[0])
      await payload.update({
        collection: 'pages',
        id: found.docs[0].id,
        data,
        overrideAccess: true,
        context,
      })
    else await payload.create({ collection: 'pages', data, overrideAccess: true, context })
    payload.logger.info(`Halaman ${page.slug} diisi.`)
  }
  await updateGlobals(payload)
}

try {
  await main()
  process.exit(0)
} catch (error) {
  console.error(error)
  process.exit(1)
}
