// src/data/mergedContactData.js
import { departments, getDepartmentBySlug } from './departmentsData';
import { departmentContacts, quickContactCards, socialMediaLinks, mainOffice, campusAddress } from './contactData';

// Map department contacts from contactData to departments
export const getDepartmentContactInfo = (slug) => {
  const department = getDepartmentBySlug(slug);
  if (!department) return null;

  // Find matching contact from departmentContacts
  const contact = departmentContacts.find(
    (c) => c.name.toLowerCase().includes(department.shortName?.toLowerCase() || '') ||
          department.name.toLowerCase().includes(c.name.toLowerCase())
  );

  // Create department-specific social links
  const deptSocial = socialMediaLinks.map(link => ({
    ...link,
    url: link.url.replace('iottugondar', slug.replace('-', ''))
  }));

  // Build staff contacts from available data
  const staffContacts = contact ? [
    {
      id: 1,
      name: contact.head || 'Department Head',
      title: 'Head of Department',
      email: contact.email || `${slug}@iot.uog.edu.et`,
      phone: contact.phone || '+251-58-111-0000',
      office: contact.location || `${department.name} Office`
    }
  ] : [
    {
      id: 1,
      name: 'Dr. Abebe Kebede',
      title: 'Head of Department',
      email: `${slug}@iot.uog.edu.et`,
      phone: '+251-58-111-0000',
      office: `${department.name} Office`
    }
  ];

  return {
    ...department,
    contact: {
      address: contact?.location || `${department.name}, University of Gondar, Institute of Technology, Gondar, Ethiopia`,
      phone: contact?.phone || '+251-58-111-0000',
      email: contact?.email || `${slug}@iot.uog.edu.et`,
      departmentHead: contact?.head || 'Department Head',
      staffContacts: staffContacts,
      social: deptSocial.reduce((acc, link) => {
        acc[link.platform.toLowerCase()] = link.url;
        return acc;
      }, {}),
      description: contact?.description || department.description
    }
  };
};

export const getMainOfficeInfo = () => mainOffice;
export const getCampusAddress = () => campusAddress;
export const getQuickContactCards = () => quickContactCards;
export const getSocialMediaLinks = () => socialMediaLinks;