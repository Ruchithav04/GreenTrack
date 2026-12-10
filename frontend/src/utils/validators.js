export const validateProject = (project) => {
  const errors = {};

  if (!project.name || !project.name.trim()) {
    errors.name = "Project name is required";
  }

  if (!project.location || !project.location.trim()) {
    errors.location = "Location is required";
  }

  if (!project.target || Number(project.target) <= 0) {
    errors.target = "Target must be greater than zero";
  }

  return errors;
};

export const validateLogin = (user) => {
  const errors = {};

  if (!user.email || !user.email.includes("@")) {
    errors.email = "Enter a valid email";
  }

  if (!user.password || user.password.length < 6) {
    errors.password = "Password must contain at least 6 characters";
  }

  return errors;
};