export const albumsApi = {
  downloadAlbum: (albumId: string) => {
    return fetch(`/api/albums/edit/${albumId}`, {
      method: "GET",
      credentials: "include",
      headers: { 'Content-Type': 'application/json' }
    });
  },

  downloadAlbums: () => {
    return fetch("/api/albums/show", {
      method: "GET",
      credentials: "include"
    });
  },

  createAlbum: (formData: FormData) => {
    return fetch('/api/albums/create', {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });
  },

  editAlbum: (albumId: string, formData: FormData) => {
    return fetch(`/api/albums/edit/${albumId}`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
    });
  },

  deleteImage: (imageId: number) => {
    return fetch(`/api/albums/edit/${imageId}`, {
      method: "DELETE",
      credentials: "include",
      headers: {
        'Content-Type': 'application/json'
      },
    });
  },

  deleteAlbum: (albumId: number) => {
    return fetch("/api/albums/delete", {
      method: "DELETE",
      credentials: "include",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ albumId: albumId })
    });
  }
}