export class Profile {
  constructor(data) {
    this.id = data.id || data._id
    this.name = data.name
    this.picture = data.picture
  }
}

export class Account extends Profile {
  /**
   * @typedef AccountData
   * @property {string} id
   * @property {string} email
   * @property {string} name
   * @property {string} picture
   * 
   * @param {AccountData} data
   */
  constructor(data) {
    super(data)
    this.email = data.email
    // REVIEW INHERITANCE
    // this.id = data.id
    // this.name = data.name
    // this.picture = data.picture
    // TODO add additional properties if needed
  }
}

