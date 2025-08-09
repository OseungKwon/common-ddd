class FullName {
  constructor(
    public firstName: string,
    public lastName: string
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  public FirstName(): string {
    return this.firstName;
  }

  public LastName(): string {
    return this.lastName;
  }
}

const fulName = new FullName('John', 'Doe');

console.log(fulName.FirstName());
console.log(fulName.LastName());
