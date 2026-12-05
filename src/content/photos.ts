// УСІ ФОТО САЙТУ. Кожне місце має власний запис і власний файл,
// тому заміна одного фото не змінює жодне інше.
//
// Як замінити фото: покладіть новий .jpg у src/assets/photos/… під тією самою назвою.
//   own(файл, старе фото, кадрування, кадрування старого)  — власне фото Альфа Авангард
//   stock(id)                                              — фото з Unsplash, власного поки немає
import type { StaticImageData } from 'next/image'
import homeBrandPeugeot from '@/assets/photos/home/brand-peugeot.jpg'
import homeBrandCitroen from '@/assets/photos/home/brand-citroen.jpg'
import homeBrandOpel from '@/assets/photos/home/brand-opel.jpg'
import homeBrandDs from '@/assets/photos/home/brand-ds.jpg'
import homeServiceMaintenance from '@/assets/photos/home/service-maintenance.jpg'
import homeServiceBusiness from '@/assets/photos/home/service-business.jpg'
import brandsHeader from '@/assets/photos/brands/header.jpg'
import brandsCardPeugeot from '@/assets/photos/brands/card-peugeot.jpg'
import brandsCardCitroen from '@/assets/photos/brands/card-citroen.jpg'
import brandsCardOpel from '@/assets/photos/brands/card-opel.jpg'
import brandsCardDs from '@/assets/photos/brands/card-ds.jpg'
import brandPagePeugeotWide from '@/assets/photos/brand-page/peugeot-wide.jpg'
import brandPageCitroenWide from '@/assets/photos/brand-page/citroen-wide.jpg'
import brandPageOpelWide from '@/assets/photos/brand-page/opel-wide.jpg'
import brandPageDsWide from '@/assets/photos/brand-page/ds-wide.jpg'
import brandPageJeepWide from '@/assets/photos/brand-page/jeep-wide.jpg'
import brandPagePeugeotPhone from '@/assets/photos/brand-page/peugeot-phone.jpg'
import brandPageCitroenPhone from '@/assets/photos/brand-page/citroen-phone.jpg'
import brandPageOpelPhone from '@/assets/photos/brand-page/opel-phone.jpg'
import brandPageDsPhone from '@/assets/photos/brand-page/ds-phone.jpg'
import brandPageJeepPhone from '@/assets/photos/brand-page/jeep-phone.jpg'
import servicesMaintenance from '@/assets/photos/services/maintenance.jpg'
import servicesTestdrive from '@/assets/photos/services/testdrive.jpg'
import servicesFinance from '@/assets/photos/services/finance.jpg'
import servicesInsurance from '@/assets/photos/services/insurance.jpg'
import servicesTow from '@/assets/photos/services/tow.jpg'
import servicesBusiness from '@/assets/photos/services/business.jpg'
import aboutHeader from '@/assets/photos/about/header.jpg'
import aboutSales from '@/assets/photos/about/sales.jpg'
import aboutService from '@/assets/photos/about/service.jpg'
import aboutCorporate from '@/assets/photos/about/corporate.jpg'
import aboutLounge from '@/assets/photos/about/lounge.jpg'
import contactsHeader from '@/assets/photos/contacts/header.jpg'

// ── ПЕРЕМИКАЧ ФОТО ──────────────────────────────────────────────
// true  — власні фото Альфа Авангард
// false — повернути всі фото, які були раніше (Unsplash)
const USE_OWN_PHOTOS: boolean = true

/** dim — затемнення фото: 0 (немає) … 1 (чорне) */
export type Photo = { src: string; pos?: string; dim?: number }

const stock = (id: string, pos?: string): Photo => ({ src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`, pos })
const own = (file: StaticImageData, oldId: string, pos?: string, oldPos?: string): Photo =>
  USE_OWN_PHOTOS ? { src: file.src, pos } : stock(oldId, oldPos)

/** Стиль фону для фото */
export const bg = (p: Photo) => ({
  backgroundImage: `${p.dim ? `linear-gradient(rgb(0 0 0 / ${p.dim}), rgb(0 0 0 / ${p.dim})), ` : ''}url('${p.src}')`,
  backgroundPosition: p.pos,
})

export const PHOTOS = {
  // ГОЛОВНА
  home: {
    hero: stock('1775839747065-bfd776ae3bbc'), // великий банер при вході (Jeep у пустелі)
    testdrive: stock('1647866711039-678ab690a98f'), // плитка «Тест-драйв за записом»
    // картки брендів
    brands: {
      peugeot: own(homeBrandPeugeot, '1742811969388-d73cc0413d76'),
      citroen: own(homeBrandCitroen, '1770563411105-fdf9405087d8'),
      opel: own(homeBrandOpel, '1703098916487-ab6668147d50'),
      ds: own(homeBrandDs, '1498084393753-b411b2d26b34'),
      jeep: stock('1506015391300-4802dc74de2e'),
    } as Record<string, Photo>,
    // плитки послуг із фото
    services: {
      maintenance: { ...own(homeServiceMaintenance, '1615906655593-ad0386982a0f', 'center 88%'), dim: USE_OWN_PHOTOS ? 0.3 : 0 },
      business: { ...own(homeServiceBusiness, '1768400554801-2002b63e0591'), dim: USE_OWN_PHOTOS ? 0.3 : 0 },
    } as Record<string, Photo>,
  },

  // БРЕНДИ
  brands: {
    header: own(brandsHeader, '1727893327548-031c0f831cdb'), // шапка сторінки
    // картки брендів
    cards: {
      peugeot: own(brandsCardPeugeot, '1742811969388-d73cc0413d76'),
      citroen: own(brandsCardCitroen, '1770563411105-fdf9405087d8', 'center bottom'),
      opel: own(brandsCardOpel, '1703098916487-ab6668147d50'),
      ds: own(brandsCardDs, '1498084393753-b411b2d26b34'),
      jeep: stock('1506015391300-4802dc74de2e'),
    } as Record<string, Photo>,
  },

  // СТОРІНКА ОКРЕМОГО БРЕНДУ
  brandPage: {
    // широке фото: комп'ютер і планшет
    wide: {
      peugeot: own(brandPagePeugeotWide, '1742811969388-d73cc0413d76', 'right center'),
      citroen: own(brandPageCitroenWide, '1770563411105-fdf9405087d8', 'right center'),
      opel: own(brandPageOpelWide, '1703098916487-ab6668147d50', 'right center'),
      ds: own(brandPageDsWide, '1498084393753-b411b2d26b34', 'center 72%', 'right center'),
      jeep: own(brandPageJeepWide, '1506015391300-4802dc74de2e', 'right center'),
    } as Record<string, Photo>,
    // вертикальне фото: телефон
    phone: {
      peugeot: own(brandPagePeugeotPhone, '1742811969388-d73cc0413d76'),
      citroen: own(brandPageCitroenPhone, '1770563411105-fdf9405087d8'),
      opel: own(brandPageOpelPhone, '1703098916487-ab6668147d50'),
      ds: own(brandPageDsPhone, '1498084393753-b411b2d26b34'),
      jeep: own(brandPageJeepPhone, '1506015391300-4802dc74de2e'),
    } as Record<string, Photo>,
  },

  // ПОСЛУГИ
  services: {
    header: stock('1625047509248-ec889cbff17f'), // шапка сторінки
    maintenance: { ...own(servicesMaintenance, '1615906655593-ad0386982a0f'), dim: USE_OWN_PHOTOS ? 0.3 : 0 }, // технічне обслуговування
    testdrive: own(servicesTestdrive, '1647866711039-678ab690a98f'), // тест-драйв
    finance: own(servicesFinance, '1681505531034-8d67054e07f6'), // кредит і лізинг
    insurance: own(servicesInsurance, '1787063860678-3890a75caf18'), // страхування
    tow: own(servicesTow, '1673337138671-83fc6e06e9ad'), // евакуатор
    business: own(servicesBusiness, '1768400554801-2002b63e0591'), // для бізнесу
  },

  // ПРО НАС
  about: {
    header: own(aboutHeader, '1592086468545-a0578d5bc876', 'center', 'center 58%'), // шапка сторінки
    sales: own(aboutSales, '1785665672101-bb766b04b974'), // продажі та фінанси
    service: own(aboutService, '1615906655593-ad0386982a0f'), // сервісний центр
    corporate: own(aboutCorporate, '1768400554801-2002b63e0591'), // корпоративний відділ
    lounge: own(aboutLounge, '1721899252216-cc2d60426d4b'), // клієнтський лаунж
  },

  // КОНТАКТИ
  contacts: {
    header: own(contactsHeader, '1727893207350-4dbf20ee636e'), // шапка сторінки
  },

  // СТОРІНКА 404
  notFound: {
    header: stock('1572401611152-cf63d874b019'), // шапка сторінки
  },
}
