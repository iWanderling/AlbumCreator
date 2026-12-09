export const shareApi = {
  shareAlbum: (albumId: string) => {
    return fetch(`/api/share/albums/${albumId}`, {
      method: "GET",
      credentials: "include",
      headers: { 'Content-Type': 'application/json' }
    });
  },

  shareProfile: (profileId: string) => {
    return fetch(`/api/share/profiles/${profileId}`, {
      method: "GET",
      credentials: "include",
      headers: { 'Content-Type': 'application/json' }
    });
  }
}