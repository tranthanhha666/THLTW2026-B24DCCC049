/**
 * English locale for VanBan module
 * Add to your locales/en-US.ts
 */

export const vanBanLocaleEN = {
  // Page titles
  'vanban.title': 'Graduation Certificate Management',
  'vanban.admin.title': 'Manage & Configure Certificates',
  'vanban.search.title': 'Search Graduation Certificate',

  // Menu items
  'vanban.menu.management': 'Certificate Register & Decisions',
  'vanban.menu.config': 'Field Configuration',
  'vanban.menu.certificate': 'Manage Certificates',
  'vanban.menu.search': 'Search Certificates',

  // Certificate Register
  'vanban.sovanbang.title': 'Certificate Register',
  'vanban.sovanbang.add': 'Create Register',
  'vanban.sovanbang.edit': 'Update Register',
  'vanban.sovanbang.year': 'Year',
  'vanban.sovanbang.firstNumber': 'Starting Number',
  'vanban.sovanbang.nextNumber': 'Next Certificate Number',
  'vanban.sovanbang.status': 'Status',
  'vanban.sovanbang.status.active': 'Active',
  'vanban.sovanbang.status.inactive': 'Inactive',

  // Graduate Decision
  'vanban.quyetdinh.title': 'Graduate Decision',
  'vanban.quyetdinh.add': 'Create Decision',
  'vanban.quyetdinh.edit': 'Update Decision',
  'vanban.quyetdinh.number': 'Decision Number',
  'vanban.quyetdinh.date': 'Issue Date',
  'vanban.quyetdinh.excerpt': 'Excerpt',
  'vanban.quyetdinh.register': 'Certificate Register',
  'vanban.quyetdinh.totalStudents': 'Total Students',
  'vanban.quyetdinh.status': 'Status',
  'vanban.quyetdinh.status.draft': 'Draft',
  'vanban.quyetdinh.status.published': 'Published',
  'vanban.quyetdinh.status.closed': 'Closed',

  // Form Field Configuration
  'vanban.truong.title': 'Field Configuration',
  'vanban.truong.add': 'Add Field',
  'vanban.truong.edit': 'Update Field',
  'vanban.truong.name': 'Field Name',
  'vanban.truong.dataType': 'Data Type',
  'vanban.truong.dataType.string': 'Text (String)',
  'vanban.truong.dataType.number': 'Number',
  'vanban.truong.dataType.date': 'Date',
  'vanban.truong.required': 'Required',
  'vanban.truong.order': 'Display Order',
  'vanban.truong.required.yes': 'Yes',
  'vanban.truong.required.no': 'No',

  // Certificate Information
  'vanban.thongtin.title': 'Manage Certificates',
  'vanban.thongtin.add': 'Add Certificate',
  'vanban.thongtin.edit': 'Update Certificate',
  'vanban.thongtin.filter': 'Filter by decision:',
  'vanban.thongtin.number': 'Register Number',
  'vanban.thongtin.certificateId': 'Certificate Number',
  'vanban.thongtin.studentId': 'Student ID',
  'vanban.thongtin.fullName': 'Full Name',
  'vanban.thongtin.dateOfBirth': 'Date of Birth',
  'vanban.thongtin.basicInfo': 'Basic Information',
  'vanban.thongtin.additionalInfo': 'Additional Information',
  'vanban.thongtin.status': 'Status',
  'vanban.thongtin.status.draft': 'Draft',
  'vanban.thongtin.status.completed': 'Completed',

  // Search
  'vanban.search.instruction': 'Enter at least 2 parameters to search',
  'vanban.search.certificateId': 'Certificate Number',
  'vanban.search.registerNumber': 'Register Number',
  'vanban.search.studentId': 'Student ID',
  'vanban.search.fullName': 'Full Name',
  'vanban.search.dateOfBirth': 'Date of Birth',
  'vanban.search.button': 'Search',
  'vanban.search.result': 'Search Results',
  'vanban.search.noResult': 'No results found',
  'vanban.search.viewDetails': 'View Details',
  'vanban.search.details.title': 'Certificate Details',
  'vanban.search.details.issuedDate': 'Issued Date',
  'vanban.search.stats.totalSearches': 'Total Searches',
  'vanban.search.stats.resultCount': 'Results Found',
  'vanban.search.stats.lastUpdated': 'Last Updated',

  // Common actions
  'vanban.action.create': 'Create',
  'vanban.action.update': 'Update',
  'vanban.action.edit': 'Edit',
  'vanban.action.delete': 'Delete',
  'vanban.action.search': 'Search',
  'vanban.action.export': 'Export',
  'vanban.action.import': 'Import',
  'vanban.action.publish': 'Publish',

  // Common messages
  'vanban.message.createSuccess': 'Created successfully',
  'vanban.message.updateSuccess': 'Updated successfully',
  'vanban.message.deleteSuccess': 'Deleted successfully',
  'vanban.message.createError': 'Error creating',
  'vanban.message.updateError': 'Error updating',
  'vanban.message.deleteError': 'Error deleting',
  'vanban.message.loadError': 'Error loading data',
  'vanban.message.searchError': 'Error searching',
  'vanban.message.exportError': 'Error exporting data',
  'vanban.message.minimumSearch': 'Please enter at least 2 search parameters',
  'vanban.message.deleteConfirm': 'Are you sure you want to delete?',

  // Validation
  'vanban.validate.required': 'Please enter {name}',
  'vanban.validate.selectRequired': 'Please select {name}',
  'vanban.validate.min': '{name} must be greater than {min}',
  'vanban.validate.max': '{name} must be less than {max}',
  'vanban.validate.dateRange': 'End date must be after start date',
};

export default vanBanLocaleEN;
