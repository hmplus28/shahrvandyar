export interface RequestMenuItem {
  label: string
  path?: string
}

export interface RequestMenuGroup {
  title: string
  color: string
  items: RequestMenuItem[]
}

export const urbanPlanningMenus: RequestMenuGroup[] = [
  {
    title: 'پیش از ساخت',
    color: '#2a9d8f',
    items: [
      { label: 'صدور پروانه', path: '/requests' },
      { label: 'توقف مجوز کسب و پیشه', path: '/requests' },
      { label: 'دریافت مفاصا', path: '/requests' },
    ],
  },
  {
    title: 'در حال ساخت',
    color: '#1a3a5c',
    items: [
      { label: 'تمدید/ تجدید پروانه', path: '/requests' },
      { label: 'اصلاح پروانه', path: '/requests' },
      { label: 'عدم خلاف', path: '/requests' },
    ],
  },
  {
    title: 'پس از ساخت',
    color: '#e8943a',
    items: [
      { label: 'توسعه بنا/اضافه اشکوب', path: '/requests' },
      { label: 'پایان کار', path: '/requests' },
      { label: 'تعلیق مجوز کسب و پیشه', path: '/requests' },
    ],
  },
  {
    title: 'سایر درخواست‌ها',
    color: '#1a6fa0',
    items: [
      { label: 'استعلام دفتر خانه', path: '/requests' },
      { label: 'استعلام بانک', path: '/requests' },
      { label: 'اداره برق', path: '/requests' },
      { label: 'دادگستری', path: '/requests' },
    ],
  },
]

export const commercialMenus: RequestMenuGroup[] = [
  {
    title: 'فرآیندهای صنفی',
    color: '#e8943a',
    items: [
      { label: 'اصلاح مجوز بهره‌برداری صنفی', path: '/requests' },
      { label: 'تعلیق مجوز بهره‌برداری صنفی', path: '/requests' },
      { label: 'توقف مجوز کسب و پیشه', path: '/requests' },
      { label: 'صدور مجوز کسب و پیشه', path: '/requests' },
      { label: 'تمدید مجوز کسب و پیشه', path: '/requests' },
      { label: 'اصلاح مجوز کسب و پیشه', path: '/requests' },
    ],
  },
  {
    title: 'بازرگانی و بهره‌برداری',
    color: '#1a3a5c',
    items: [
      { label: 'اصلاح مجوز بهره‌برداری', path: '/requests' },
      { label: 'تمدید مجوز بهره‌برداری', path: '/requests' },
      { label: 'تعلیق مجوز کسب و پیشه', path: '/requests' },
      { label: 'صدور مجوز کسب و پیشه', path: '/requests' },
    ],
  },
]

export const megaMenuGroups: RequestMenuGroup[] = [...urbanPlanningMenus, ...commercialMenus]
