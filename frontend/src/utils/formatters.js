export const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-IN");
};

export const calculateProgress = (achieved, target) => {
  if (!target || target <= 0) return 0;

  return Math.min(
    100,
    Math.round((achieved / target) * 100)
  );
};