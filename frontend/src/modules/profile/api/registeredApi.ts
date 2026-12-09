export const registeredApi = {
  downloadProfiles: () => {
    return fetch("/api/share/users", {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    });
  }
}