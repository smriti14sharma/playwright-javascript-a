
export class UserApi {
  constructor(request) {
    this.request = request;
    this.baseURL = process.env.API_BASE_URL;
  }

  // Register a new user through the API
  async registerUser(userData) {
    return await this.request.post(
      `${this.baseURL}/users/register`,
      {
        data: userData,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}
