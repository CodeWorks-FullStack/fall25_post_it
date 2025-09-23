export class Profile {
  constructor(data) {
    this.id = data.id || data._id
    this.name = data.name
    this.picture = data.picture
  }
}

export class Account extends Profile {
  constructor(data) {
    super(data)
    this.email = data.email

    // REVIEW INHERITANCE (all of these properties are inherited from the profile class)
    // this.id = data.id
    // this.name = data.name
    // this.picture = data.picture
  }
}

