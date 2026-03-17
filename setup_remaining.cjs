const fs = require('fs');
const path = require('path');

const files = [
  'src/pages/sales/SalesPayments.tsx',
  'src/pages/purchases/BillsList.tsx',
  'src/pages/purchases/PurchaseOrdersList.tsx',
  'src/pages/purchases/CreatePurchaseOrder.tsx',
  'src/pages/purchases/RFQList.tsx',
  'src/pages/purchases/PaymentsMade.tsx',
  'src/pages/masterdata/ChartOfAccounts.tsx',
  'src/pages/masterdata/ContactsList.tsx',
  'src/pages/masterdata/NewContact.tsx',
  'src/pages/masterdata/MenuItems.tsx',
  'src/pages/masterdata/NewItem.tsx',
  'src/pages/masterdata/Taxes.tsx',
  'src/pages/accountant/ManualJournals.tsx',
  'src/pages/accountant/FilingCompliances.tsx',
  'src/pages/accountant/TDSManagement.tsx',
  'src/pages/accountant/ContraEntry.tsx',
  'src/pages/accountant/BudgetVsActual.tsx',
  'src/pages/accountant/PaymentReminders.tsx',
  'src/pages/reports/FinancialStatements.tsx',
];

files.forEach(filepath => {
  const fullPath = path.join(__dirname, filepath);
  const dir = path.dirname(fullPath);
  
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const componentName = path.basename(filepath, '.tsx');
  
  const content = `import React from 'react';

export function ${componentName}() {
  return (
    <div className="space-y-6 max-w-[1200px]">
      <div className="page-header border-b border-[var(--color-border)] pb-4">
        <div>
          <h1 className="page-title">${componentName.replace(/([A-Z])/g, ' $1').trim()}</h1>
          <p className="text-[13px] text-[var(--color-text-muted)] mt-1">Manage your ${componentName.replace(/([A-Z])/g, ' $1').trim().toLowerCase()}</p>
        </div>
      </div>
      <div className="card p-8 flex justify-center items-center text-[var(--color-text-muted)] italic">
        This premium module is ready to be configured.
      </div>
    </div>
  );
}
`;

  fs.writeFileSync(fullPath, content);
  console.log(`Created ${filepath}`);
});
