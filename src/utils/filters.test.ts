import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterDoctors,
  filterServices,
  getDoctorDepartments,
  getServiceCategories,
} from './filters';
import { generateSqlBackup, getInitialSeedBundle } from '../data/database';

test('seed bundle contains all BG Hospital PDF data and generates valid SQL dump', () => {
  const bundle = getInitialSeedBundle();
  assert.equal(bundle.hospitalInfo.name, 'BG Hospital & Research Centre Pvt. Ltd.');
  assert.equal(bundle.hospitalInfo.emergency_phone, '+977-61-538975');
  assert.ok(bundle.sliderImages.length >= 3);
  assert.ok(bundle.services.length >= 13);
  assert.ok(bundle.doctors.length >= 18);

  const sql = generateSqlBackup(bundle);
  assert.ok(sql.includes('INSERT OR REPLACE INTO hospital_info'));
  assert.ok(sql.includes('Prof. Dr. Nirmal Lamichhane'));
  assert.ok(sql.includes('Epilepsy Clinic & 24h Video EEG'));
});

test('service and doctor filters work accurately', () => {
  const bundle = getInitialSeedBundle();
  const categories = getServiceCategories(bundle.services);
  assert.ok(categories.includes('Mental Health & Rehab'));
  assert.ok(categories.includes('Specialty Clinics'));

  const specialtyServices = filterServices(bundle.services, 'Specialty Clinics');
  assert.ok(specialtyServices.length >= 4);

  const departments = getDoctorDepartments(bundle.doctors);
  assert.ok(departments.includes('Neuropsychiatry'));

  const neuroDocs = filterDoctors(bundle.doctors, 'Nirmal', 'Neuropsychiatry');
  assert.equal(neuroDocs.length, 1);
  assert.equal(neuroDocs[0].name, 'Prof. Dr. Nirmal Lamichhane');
});
