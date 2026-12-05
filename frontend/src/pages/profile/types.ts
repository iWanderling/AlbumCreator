export interface EditProfileDataPayload {
  email: string,
  name: string,
  surname: string
}

export interface ChangePasswordPayload {
  previous: string,
  new: string,
  submit: string
}