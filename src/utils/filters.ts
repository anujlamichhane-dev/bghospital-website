import type { Doctor, HospitalService } from '../types/hospital';

export function filterServices(
  services: HospitalService[],
  selectedCategory: string
): HospitalService[] {
  if (!selectedCategory || selectedCategory === 'All') {
    return services;
  }
  return services.filter((service) => service.category === selectedCategory);
}

export function getServiceCategories(services: HospitalService[]): string[] {
  const unique = new Set<string>();
  for (const s of services) {
    if (s.category) unique.add(s.category);
  }
  return ['All', ...Array.from(unique)];
}

export function filterDoctors(
  doctors: Doctor[],
  searchQuery: string,
  selectedDepartment: string
): Doctor[] {
  const q = searchQuery.trim().toLowerCase();
  return doctors.filter((doc) => {
    const matchesDepartment =
      !selectedDepartment ||
      selectedDepartment === 'All' ||
      doc.department === selectedDepartment;
    if (!matchesDepartment) return false;
    if (!q) return true;
    return (
      doc.name.toLowerCase().includes(q) ||
      doc.specialty.toLowerCase().includes(q) ||
      doc.department.toLowerCase().includes(q) ||
      doc.qualification.toLowerCase().includes(q)
    );
  });
}

export function getDoctorDepartments(doctors: Doctor[]): string[] {
  const unique = new Set<string>();
  for (const d of doctors) {
    if (d.department) unique.add(d.department);
  }
  return ['All', ...Array.from(unique)];
}
