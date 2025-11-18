import { v4 as uuidv4 } from 'uuid';

const phishingTemplates = [
  // EASY - 15 obvious phishing emails
  { difficulty: 'easy', subject: 'Urgent: Account Suspended', sender: 'security@paypa1-support.com', body: 'Dear Customer, Your account will be suspended. Click: http://paypa1-verify.com', isPhishing: true, indicators: ['Misspelled domain', 'Creates urgency', 'Suspicious URL'] },
  { difficulty: 'easy', subject: 'You Won \,000,000!', sender: 'winner@lottery.biz', body: 'CONGRATULATIONS! Send us your bank details to claim prize!', isPhishing: true, indicators: ['Too good to be true', 'Requests bank details', 'Suspicious domain'] },
  { difficulty: 'easy', subject: 'FREE iPHONE!!!', sender: 'gifts@free-iphone.xyz', body: 'CLICK NOW!!! FREE iPHONE 15!!! http://free-iphone.xyz', isPhishing: true, indicators: ['All caps', 'Suspicious .xyz domain', 'Too good to be true'] },
  { difficulty: 'easy', subject: 'Netflix Suspended', sender: 'support@netfl1x.com', body: 'Update payment: http://netfl1x-update.com or account deleted!', isPhishing: true, indicators: ['Misspelled domain', 'Threatens deletion', 'Suspicious URL'] },
  { difficulty: 'easy', subject: 'IRS Tax Refund', sender: 'refunds@irs.net', body: 'Claim \,847 refund. Provide SSN and bank account.', isPhishing: true, indicators: ['IRS never emails', 'Requests SSN', 'Wrong domain'] },
  { difficulty: 'easy', subject: 'Package Delivery Failed', sender: 'delivery@fedx.com', body: 'Pay \.99 redelivery fee: http://fedx-redelivery.com', isPhishing: true, indicators: ['Misspelled FedEx', 'Requests payment', 'Suspicious domain'] },
  { difficulty: 'easy', subject: 'Microsoft Security Alert', sender: 'security@micros0ft.com', body: '5 VIRUSES DETECTED! Download fix: http://microsoft-fix.com', isPhishing: true, indicators: ['Misspelled domain', 'Fake virus alert', 'Microsoft doesn\'t email alerts'] },
  { difficulty: 'easy', subject: 'Amazon Account Locked', sender: 'verify@amaz0n.org', body: 'Verify now with password and credit card or account deleted!', isPhishing: true, indicators: ['Misspelled domain', 'Requests credentials', 'Fake urgency'] },
  { difficulty: 'easy', subject: 'Bank Account Verification', sender: 'security@bank-0f-america.com', body: 'Verify account immediately: http://boa-verify.com', isPhishing: true, indicators: ['Misspelled domain', 'Suspicious URL', 'Banks don\'t email for verification'] },
  { difficulty: 'easy', subject: 'Apple ID Suspended', sender: 'support@app1e-id.com', body: 'Your Apple ID suspended. Verify: http://app1e-verify.com', isPhishing: true, indicators: ['Misspelled domain', 'Apple doesn\'t suspend via email', 'Suspicious URL'] },
  { difficulty: 'easy', subject: 'Google Security Warning', sender: 'alerts@g00gle-security.com', body: 'Suspicious login detected! Change password: http://g00gle-reset.com', isPhishing: true, indicators: ['Misspelled domain', 'Suspicious URL', 'Google uses different process'] },
  { difficulty: 'easy', subject: 'Western Union Money Transfer', sender: 'transfer@western-uni0n.net', body: 'You received \,000! Claim: http://wu-claim.net', isPhishing: true, indicators: ['Misspelled domain', 'Unsolicited money', 'Suspicious URL'] },
  { difficulty: 'easy', subject: 'Facebook Account Warning', sender: 'security@faceb00k-help.com', body: 'Account will be deleted! Verify: http://fb-verify.com', isPhishing: true, indicators: ['Misspelled domain', 'Fake threat', 'Suspicious URL'] },
  { difficulty: 'easy', subject: 'LinkedIn Premium Free', sender: 'offers@1inkedin-premium.com', body: 'Get FREE Premium! Enter credit card: http://linkedin-free.com', isPhishing: true, indicators: ['Misspelled domain', 'Requests credit card', 'Too good to be true'] },
  { difficulty: 'easy', subject: 'Instagram Verification Badge', sender: 'verify@1nstagram-official.com', body: 'Get verified badge for \! Pay now: http://insta-verify.com', isPhishing: true, indicators: ['Misspelled domain', 'Instagram doesn\'t sell badges', 'Suspicious payment'] },

  // LEGITIMATE EMAILS - 10 safe emails
  { difficulty: 'easy', subject: 'Your Package Delivery', sender: 'notifications@amazon.com', body: 'Order #AMZ-2847593 shipped. Track: https://amazon.com/track/AMZ-2847593', isPhishing: false, indicators: ['Legitimate domain', 'Proper URL', 'Professional format'] },
  { difficulty: 'easy', subject: 'Team Meeting Tomorrow', sender: 'manager@company.com', body: 'Weekly sync at 2 PM in Conference Room B. Agenda: Q4 updates.', isPhishing: false, indicators: ['Internal email', 'No suspicious links', 'Professional tone'] },
  { difficulty: 'easy', subject: 'Password Reset Confirmation', sender: 'noreply@accounts.google.com', body: 'Your Google password was changed. If not you, secure account at https://myaccount.google.com', isPhishing: false, indicators: ['Legitimate Google domain', 'Proper HTTPS URL', 'Standard notification'] },
  { difficulty: 'easy', subject: 'Monthly Newsletter', sender: 'newsletter@company.com', body: 'This month\'s updates: New features, team highlights, upcoming events.', isPhishing: false, indicators: ['Expected newsletter', 'Company domain', 'No suspicious requests'] },
  { difficulty: 'easy', subject: 'Receipt for Your Purchase', sender: 'receipts@apple.com', body: 'Thank you for your purchase. Receipt #APL-12345. View: https://secure.apple.com/receipts', isPhishing: false, indicators: ['Legitimate Apple domain', 'Proper HTTPS', 'Expected receipt'] },
  { difficulty: 'easy', subject: 'Appointment Reminder', sender: 'reminders@calendar.google.com', body: 'Reminder: Doctor appointment tomorrow at 10 AM.', isPhishing: false, indicators: ['Google Calendar domain', 'Expected reminder', 'No suspicious links'] },
  { difficulty: 'easy', subject: 'Welcome to Our Service', sender: 'welcome@service.com', body: 'Thanks for signing up! Get started: https://service.com/getting-started', isPhishing: false, indicators: ['Expected welcome email', 'Legitimate domain', 'Proper URL'] },
  { difficulty: 'easy', subject: 'Invoice #12345', sender: 'billing@company.com', body: 'Your invoice for November 2025. Amount due: \.99. View: https://company.com/invoices/12345', isPhishing: false, indicators: ['Company domain', 'Expected invoice', 'Proper HTTPS URL'] },
  { difficulty: 'easy', subject: 'Security Code', sender: 'noreply@accounts.microsoft.com', body: 'Your verification code is: 847293. Don\'t share this code.', isPhishing: false, indicators: ['Legitimate Microsoft domain', 'Expected 2FA code', 'Security warning included'] },
  { difficulty: 'easy', subject: 'Shipping Notification', sender: 'shipping@ups.com', body: 'Your package will arrive tomorrow. Tracking: 1Z999AA10123456784', isPhishing: false, indicators: ['Legitimate UPS domain', 'Valid tracking format', 'Expected notification'] },

  // MEDIUM - 15 moderately sophisticated phishing
  { difficulty: 'medium', subject: 'Security Alert from Your Bank', sender: 'alerts@secure-banking.com', body: 'We detected unusual activity. Review transactions at https://secure-banking.com/review (looks legitimate but isn\'t your bank)', isPhishing: true, indicators: ['Generic sender', 'Not your actual bank domain', 'Pressure to act quickly'] },
  { difficulty: 'medium', subject: 'IT Department: System Upgrade', sender: 'it@company-systems.com', body: 'Mandatory system upgrade tonight. Download patch: https://company-systems.com/patch.exe', isPhishing: true, indicators: ['Suspicious domain', 'Executable download', 'IT doesn\'t email patches'] },
  { difficulty: 'medium', subject: 'Your Colleague Shared a Document', sender: 'noreply@doc-share.com', body: 'John Smith shared "Q4 Report.pdf". View: https://doc-share.com/view?id=abc123', isPhishing: true, indicators: ['Unknown sharing service', 'Generic sender', 'Verify with colleague first'] },
  { difficulty: 'medium', subject: 'LinkedIn: You Appeared in 15 Searches', sender: 'notifications@linkedin-mail.com', body: 'See who viewed your profile: https://linkedin-mail.com/profile/views', isPhishing: true, indicators: ['Slightly off domain', 'LinkedIn uses linkedin.com', 'Suspicious subdomain'] },
  { difficulty: 'medium', subject: 'Dropbox: File Shared With You', sender: 'no-reply@dropbox-files.com', body: 'Sarah Johnson shared "Contract.pdf". Access: https://dropbox-files.com/shared/abc', isPhishing: true, indicators: ['Not official Dropbox domain', 'Verify with sender', 'Suspicious URL structure'] },
  { difficulty: 'medium', subject: 'Microsoft 365: Password Expiring Soon', sender: 'admin@office365-services.com', body: 'Your password expires in 3 days. Update now: https://office365-services.com/password', isPhishing: true, indicators: ['Not official Microsoft domain', 'Creates urgency', 'Microsoft uses different process'] },
  { difficulty: 'medium', subject: 'HR: Update Your Information', sender: 'hr@company-portal.com', body: 'Annual information update required. Login: https://company-portal.com/hr/update', isPhishing: true, indicators: ['Verify domain with HR', 'Suspicious portal domain', 'Requests login'] },
  { difficulty: 'medium', subject: 'Zoom Meeting Invitation', sender: 'noreply@zoom-meetings.net', body: 'Join meeting: https://zoom-meetings.net/j/123456789. Meeting ID: 123 456 789', isPhishing: true, indicators: ['Wrong domain (.net)', 'Zoom uses zoom.us', 'Verify with meeting organizer'] },
  { difficulty: 'medium', subject: 'DocuSign: Document Requires Signature', sender: 'dse@docusign-mail.com', body: 'Review and sign: https://docusign-mail.com/sign/abc123', isPhishing: true, indicators: ['Slightly off domain', 'DocuSign uses docusign.net', 'Verify sender'] },
  { difficulty: 'medium', subject: 'Adobe: Creative Cloud Renewal', sender: 'billing@adobe-cloud.com', body: 'Subscription expires soon. Renew: https://adobe-cloud.com/renew', isPhishing: true, indicators: ['Not official Adobe domain', 'Adobe uses adobe.com', 'Verify in account'] },
  { difficulty: 'medium', subject: 'GitHub: Security Alert', sender: 'noreply@github-security.com', body: 'Suspicious activity on your repository. Review: https://github-security.com/alerts', isPhishing: true, indicators: ['Wrong domain', 'GitHub uses github.com', 'Check actual GitHub'] },
  { difficulty: 'medium', subject: 'Slack: New Message from CEO', sender: 'notifications@slack-messages.com', body: 'Urgent message from CEO. Read: https://slack-messages.com/read/urgent', isPhishing: true, indicators: ['Not official Slack domain', 'Verify in actual Slack', 'CEO wouldn\'t use external link'] },
  { difficulty: 'medium', subject: 'PayPal: Payment Received', sender: 'service@paypal-notify.com', body: 'You received $500. View transaction: https://paypal-notify.com/transaction/abc', isPhishing: true, indicators: ['Suspicious domain', 'PayPal uses paypal.com', 'Check actual PayPal account'] },
  { difficulty: 'medium', subject: 'Twitter: Verify Your Account', sender: 'verify@twitter-official.com', body: 'Get verified badge. Apply: https://twitter-official.com/verification', isPhishing: true, indicators: ['Wrong domain', 'Twitter uses twitter.com', 'Verification is through app'] },
  { difficulty: 'medium', subject: 'Salesforce: Login Attempt Blocked', sender: 'security@salesforce-alerts.com', body: 'Suspicious login blocked. Verify: https://salesforce-alerts.com/verify', isPhishing: true, indicators: ['Not official domain', 'Salesforce uses salesforce.com', 'Check actual account'] },

  // HARD - 10 sophisticated, hard-to-detect phishing
  { difficulty: 'hard', subject: 'Re: Q4 Budget Approval', sender: 'cfo@company.com', body: 'Please review the attached budget spreadsheet and approve by EOD. Link: https://company.sharepoint-docs.com/budget.xlsx', isPhishing: true, indicators: ['Spoofed internal email', 'Suspicious sharepoint domain', 'Verify with CFO directly', 'Uses legitimate-looking context'] },
  { difficulty: 'hard', subject: 'Fwd: Client Contract - Urgent Review', sender: 'legal@company.com', body: 'Forwarded from external counsel. Review contract: https://secure-docreview.com/contract/client-abc. Needs signature by tomorrow.', isPhishing: true, indicators: ['Spoofed internal sender', 'External document service', 'Creates urgency', 'Verify with legal team'] },
  { difficulty: 'hard', subject: 'Microsoft 365 Message Encryption', sender: 'noreply@microsoft.com', body: 'You have received an encrypted message. Read: https://account.microsoft-secure.com/message/view?id=abc123', isPhishing: true, indicators: ['Looks very legitimate', 'Subtle domain difference', 'Microsoft uses different encryption portal', 'Check URL carefully'] },
  { difficulty: 'hard', subject: 'IT Security: Mandatory Training Completion', sender: 'security@company.com', body: 'Complete mandatory security training by Friday: https://training.company-security.com/login. Non-completion may result in account suspension.', isPhishing: true, indicators: ['Spoofed IT email', 'Suspicious training portal', 'Verify with IT department', 'Threats of suspension'] },
  { difficulty: 'hard', subject: 'Google Workspace: Admin Action Required', sender: 'admin@google.com', body: 'Action required for your domain. Review: https://admin.google-workspace.com/action. Failure to act may affect service.', isPhishing: true, indicators: ['Looks legitimate', 'Subtle domain difference', 'Google uses admin.google.com', 'Creates pressure'] },
  { difficulty: 'hard', subject: 'Re: Wire Transfer Confirmation', sender: 'finance@company.com', body: 'Please confirm wire transfer details for vendor payment. Verify account: https://secure-banking.company-portal.com/verify', isPhishing: true, indicators: ['Spoofed finance email', 'Suspicious banking portal', 'Always verify wire transfers by phone', 'Common BEC attack'] },
  { difficulty: 'hard', subject: 'OneDrive: Shared Folder Access', sender: 'no-reply@microsoft.com', body: 'John Doe shared "Executive Reports" folder. Access: https://onedrive.microsoft-cloud.com/shared/abc123', isPhishing: true, indicators: ['Looks very legitimate', 'Subtle domain difference', 'Microsoft uses onedrive.live.com', 'Verify with John'] },
  { difficulty: 'hard', subject: 'Okta: Multi-Factor Authentication Setup', sender: 'noreply@okta.com', body: 'Your admin requires MFA setup. Configure: https://company.okta-secure.com/mfa/setup', isPhishing: true, indicators: ['Spoofed Okta email', 'Suspicious subdomain', 'Okta uses company.okta.com format', 'Verify with IT'] },
  { difficulty: 'hard', subject: 'AWS: Billing Alert', sender: 'billing@amazon.com', body: 'Your AWS bill is unusually high this month. Review charges: https://console.aws-billing.com/billing', isPhishing: true, indicators: ['Looks legitimate', 'Wrong AWS console domain', 'AWS uses console.aws.amazon.com', 'Check actual AWS console'] },
  { difficulty: 'hard', subject: 'Compliance: Annual Security Audit', sender: 'compliance@company.com', body: 'Complete annual security questionnaire: https://audit.company-compliance.com/survey. Required for all employees by Nov 30.', isPhishing: true, indicators: ['Spoofed compliance email', 'Suspicious audit portal', 'Verify with compliance team', 'Check internal announcements'] },
];

export async function generatePhishingEmail(difficulty = 'medium') {
  const filtered = difficulty === 'all' 
    ? phishingTemplates 
    : phishingTemplates.filter(t => t.difficulty === difficulty || t.isPhishing === false);
  
  const template = filtered[Math.floor(Math.random() * filtered.length)];
  
  return {
    id: uuidv4(),
    ...template,
  };
}

export function getPhishingStats() {
  return {
    total: phishingTemplates.length,
    byDifficulty: {
      easy: phishingTemplates.filter(t => t.difficulty === 'easy').length,
      medium: phishingTemplates.filter(t => t.difficulty === 'medium').length,
      hard: phishingTemplates.filter(t => t.difficulty === 'hard').length
    },
    phishing: phishingTemplates.filter(t => t.isPhishing).length,
    legitimate: phishingTemplates.filter(t => !t.isPhishing).length
  };
}
