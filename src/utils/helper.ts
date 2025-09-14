
export function parseObjectName(objName: string) {
  const enodeb = objName.match(/eNodeB ID\s*=?\s*([0-9]+)/i);
  const cell = objName.match(/Local Cell ID\s*=?\s*([0-9]+)/i);
  return { enodebId: enodeb ? enodeb[1] : undefined, cellId: cell ? cell[1] : undefined };
}

export function validateCsv(rows: any[]): string | null {
  if (!rows.length) {
    return 'CSV file is empty';
  }

  const firstRow = rows[0];
  const requiredKeys = ['Result Time', 'Object Name', 'L'];

  for (const key of requiredKeys) {
    if (!(key in firstRow)) {
      return `Invalid CSV format: missing column "${key}"`;
    }
  }

  const hasValidRow = rows.some((row) => {
    const hasResultTime =
      row['Result Time'] && !isNaN(new Date(row['Result Time']).getTime());
    const hasObjectName = !!row['Object Name'];
    return hasResultTime && hasObjectName;
  });

  if (!hasValidRow) {
    return 'No valid rows found in CSV';
  }

  return null;
}

