export const generateCSV = (data) => {
  if (!data || data.length === 0) {
    return "No project data available.";
  }

  const headers = Object.keys(data[0]);

  const escapeCSV = (value) => {
    if (value === null || value === undefined) {
      return "";
    }

    const text = String(value);

    return `"${text.replace(/"/g, '""')}"`;
  };

  const rows = data.map((item) =>
    headers.map((header) => escapeCSV(item[header])).join(",")
  );

  return [
    headers.join(","),
    ...rows
  ].join("\n");
};