import type { Block, Field } from 'payload'

import { textListField } from '@/fields/hris'
import { buttonsField } from '@/fields/link'
import { imageField, sectionHeaderField } from '@/fields/section'

/** Blok halaman produk Sigi (ATS, HR, Mobile). Tampilannya ada di landing `features/sigi`. */

const text = (name: string, maxLength = 200): Field => ({ name, type: 'text', maxLength })
const area = (name: string, maxLength = 600): Field => ({ name, type: 'textarea', maxLength })

const select = (name: string, values: string[]): Field => ({
  name,
  type: 'select',
  defaultValue: values[0],
  options: values.map((value) => ({ label: value, value })),
})

const list = (name: string, fields: Field[], maxRows = 12): Field => ({
  name,
  type: 'array',
  maxRows,
  fields,
})

const TONES = ['sky', 'lavender', 'cyan', 'peach', 'white']

const rowCard = (name: string): Field =>
  list(name, [text('title', 80), text('meta', 80), text('badge', 30)], 8)

const block = (slug: string, interfaceName: string, label: string, fields: Field[]): Block => ({
  slug,
  interfaceName,
  labels: { singular: `Sigi: ${label}`, plural: `Sigi: ${label}` },
  fields,
})

export const sigiBlocks: Block[] = [
  block('sigiHero', 'SigiHeroBlock', 'Hero', [
    select('variant', ['home', 'ats', 'hr', 'mobile', 'center']),
    select('tone', TONES),
    text('eyebrow', 80),
    text('titleLineOne', 80),
    text('titleLineTwo', 80),
    area('description'),
    buttonsField(2),
    textListField('pills', 'Label manfaat', 3),
    list('images', [imageField('image'), text('label', 60)], 3),
    list('cards', [text('title', 60), area('description', 200), select('tone', TONES)], 4),
  ]),
  block('sigiCards', 'SigiCardsBlock', 'Deretan kartu', [
    select('variant', ['stats', 'products', 'services']),
    select('tone', ['white', 'cyan', 'sky']),
    text('anchor', 40),
    sectionHeaderField(),
    list('items', [
      text('eyebrow', 40),
      text('title', 100),
      area('description', 300),
      text('note', 100),
      text('linkLabel', 40),
      text('href', 200),
      select('tone', TONES),
    ]),
  ]),
  block('sigiStory', 'SigiStoryBlock', 'Alur rekrutmen (scroll)', [
    text('anchor', 40),
    sectionHeaderField(),
    list('steps', [text('label', 60), text('title', 120), area('description', 400)], 3),
    buttonsField(1),
  ]),
  block('sigiFlow', 'SigiFlowBlock', 'Alur HR dan daftar fitur berjalan', [
    text('anchor', 40),
    sectionHeaderField(),
    list('steps', [text('label', 60), text('title', 120), area('description', 400)], 3),
    text('note', 120),
    list('rows', [list('items', [text('title', 60), text('description', 120)], 12)], 3),
    buttonsField(1),
  ]),
  block('sigiPhones', 'SigiPhonesBlock', 'Cerita aplikasi HP', [
    text('anchor', 40),
    sectionHeaderField(),
    list(
      'items',
      [
        text('eyebrow', 40),
        text('title', 100),
        area('problem', 300),
        area('solution', 300),
        area('caseStudy', 300),
        imageField('image'),
        text('listTitle', 60),
        rowCard('list'),
      ],
      6,
    ),
    buttonsField(1),
  ]),
  block('sigiCases', 'SigiCasesBlock', 'Kasus: masalah, manfaat, fitur', [
    text('anchor', 40),
    sectionHeaderField(),
    select('tone', ['sky', 'lavender', 'cyan']),
    text('productLabel', 40),
    list('items', [
      text('audience', 40),
      text('problemTitle', 160),
      area('problem', 500),
      text('benefitTitle', 160),
      area('benefit', 500),
      text('featureTitle', 160),
      textListField('features', 'Fitur', 6),
      select('visual', ['card', 'phone', 'tsunami', 'redflags', 'preset', 'tier', 'bgc', 'queue']),
      imageField('image'),
      text('cardTitle', 60),
      rowCard('cardItems'),
    ]),
  ]),
  block('sigiPlans', 'SigiPlansBlock', 'Kartu harga', [
    text('anchor', 40),
    sectionHeaderField(),
    list(
      'plans',
      [
        text('name', 60),
        text('badge', 40),
        text('price', 30),
        text('unit', 60),
        area('description', 300),
        textListField('features', 'Isi paket', 8),
        { name: 'isHighlighted', type: 'checkbox' },
        text('ctaLabel', 60),
        text('ctaHref', 200),
      ],
      4,
    ),
    area('footnote', 300),
    buttonsField(1),
  ]),
  block('sigiEstimate', 'SigiEstimateBlock', 'Simulasi biaya', [
    text('anchor', 40),
    sectionHeaderField(),
    list(
      'plans',
      [
        text('name', 60),
        { name: 'monthlyPerEmployee', type: 'number', min: 0 },
        area('description', 200),
      ],
      3,
    ),
    buttonsField(1),
  ]),
  block('sigiCompare', 'SigiCompareBlock', 'Tabel perbandingan', [
    sectionHeaderField(),
    textListField('columns', 'Nama paket', 3),
    list('groups', [
      text('title', 100),
      list(
        'rows',
        [
          text('feature', 160),
          // "ya", "tidak", atau teks pendek seperti "Add-on".
          text('first', 20),
          text('second', 20),
          text('third', 20),
        ],
        20,
      ),
    ]),
  ]),
  block('sigiCta', 'SigiCtaBlock', 'Ajakan penutup', [
    text('eyebrow', 40),
    sectionHeaderField({ eyebrow: false }),
    buttonsField(1),
    text('whatsappMessage', 200),
  ]),
]
