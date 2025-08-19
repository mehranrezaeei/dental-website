export const authCheck = async ({ email, password }) => {
  if (email && email === "admin" && password && password === "123456") {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    localStorage.setItem("authenticated", true);
    return true;
  } else {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    localStorage.setItem("authenticated", false);
    return false;
  }
};

export const checkIsAuthenticated = () => {
  const val = localStorage.getItem("authenticated");
  return val === "true";
};

export const logout = () => {
  localStorage.setItem("authenticated", false);
  window.location.href = "/";
};
