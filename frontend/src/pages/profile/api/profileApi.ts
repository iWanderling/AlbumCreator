import type { EditProfileDataPayload, ChangePasswordPayload } from "../types";

export const editProfileApi = {
  changeProfile: (payload: EditProfileDataPayload) => {
    return fetch("/api/settings/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload)
    });
  },

  changePassword: (payload: ChangePasswordPayload) => {
    return fetch("/api/settings/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload)
    });
  },

  getAvatar: () => {
    return fetch("/api/settings/avatar", {
      method: "GET",
      credentials: "include"
    });
  },

  changeAvatar: (formData: FormData) => {
    return fetch('/api/settings/avatar', {
      method: 'POST',
      body: formData,
      credentials: "include"
    });
  },

  logout: () => {
    return fetch("/api/logout", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include"
    });
  },

  getProfile: () => {
    return fetch("/api/profile", {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include'
    });
  }
}

export const createAlbumApi = {

}

export const editAlbumsApi = {

}

