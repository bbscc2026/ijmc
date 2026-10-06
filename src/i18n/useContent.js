import { useMemo } from 'react'
import { departmentCategories, departments } from '../data/departments'
import * as site from '../data/siteContent'
import { departmentCategoriesAr, departmentsAr } from './ar/departments'
import * as ar from './ar/content'
import { useLanguage } from './LanguageContext'

const zipBy = (items, translations, fields) =>
  items.map((item, index) => {
    const translated = translations?.[index]
    if (!translated) return item
    return fields.reduce((acc, field) => (translated[field] ? { ...acc, [field]: translated[field] } : acc), item)
  })

function arabicContent() {
  const localizedDepartments = departments.map((department) => {
    const translated = departmentsAr[department.slug]
    if (!translated) return department
    return {
      ...department,
      ...translated,
      treatments: zipBy(department.treatments, translated.treatments, ['name', 'text']),
    }
  })

  return {
    departments: localizedDepartments,
    departmentCategories: departmentCategories.map((category) => ({
      ...category,
      label: departmentCategoriesAr[category.key] ?? category.label,
    })),
    specialists: site.specialists.map((doctor) => ({ ...doctor, ...(ar.specialistsAr[doctor.slug] ?? {}) })),
    achievements: site.achievements.map((item, index) => ({ ...item, label: ar.achievementLabelsAr[index] ?? item.label })),
    achievementsIntro: ar.achievementsIntroAr,
    testimonials: zipBy(site.testimonials, ar.testimonialsAr, ['name', 'text']),
    faqs: ar.faqsAr,
    aboutContent: ar.aboutContentAr,
    clinicTour: site.clinicTour.map((item, index) => ({ ...item, label: ar.clinicTourLabelsAr[index] ?? item.label })),
    workingHours: ar.workingHoursAr,
    contactInfo: { ...site.contactInfo, location: ar.locationAr },
    destinationText: ar.destinationTextAr,
    servicesIntro: ar.servicesIntroAr,
    treatmentHighlights: ar.treatmentHighlightsAr,
    beforeAfterGallery: {
      dental: site.beforeAfterGallery.dental.map((item) => ({ ...item, label: ar.galleryLabelsAr.dental })),
      cosmetic: site.beforeAfterGallery.cosmetic.map((item) => ({ ...item, label: ar.galleryLabelsAr.cosmetic })),
    },
  }
}

const englishContent = {
  departments,
  departmentCategories,
  specialists: site.specialists,
  achievements: site.achievements,
  achievementsIntro: site.achievementsIntro,
  testimonials: site.testimonials,
  faqs: site.faqs,
  aboutContent: site.aboutContent,
  clinicTour: site.clinicTour,
  workingHours: site.workingHours,
  contactInfo: site.contactInfo,
  destinationText: site.destinationText,
  servicesIntro: site.servicesIntro,
  treatmentHighlights: site.treatmentHighlights,
  beforeAfterGallery: site.beforeAfterGallery,
}

// Returns site content in the active language, plus helpers that don't depend on it.
export default function useContent() {
  const { lang } = useLanguage()

  return useMemo(() => {
    const content = lang === 'ar' ? arabicContent() : englishContent
    return {
      ...content,
      clinicReview: site.clinicReview,
      socialLinks: site.socialLinks,
      whatsappLink: site.whatsappLink,
      telLink: site.telLink,
      getDepartment: (slug) => content.departments.find((department) => department.slug === slug),
      getSpecialist: (slug) => content.specialists.find((doctor) => doctor.slug === slug),
    }
  }, [lang])
}
