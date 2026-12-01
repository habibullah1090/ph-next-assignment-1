# Type Alias vs Interface in TypeScript
## Introduction

JavaScript we can not specifically set type for a variable. So, we have invented TypeScript to get that feature on top of the JavaScript. This allows us to set specific type or a list of types to a specific variable.

TypeScript allows types to be defined separately from the variables that use them.

This provide us type safety, code improvement, lower or no production bugs.

## Type Aliases

Type Aliases allow defining types with a custom name (an alias), and are suitable for unions, tuples, primitive types, array types, function types, and object types.

```
type User = {
  name: string;
  age: number
}

const user: User = {
  name: "MdHabibullah",
  age: 26
}

type Status = "success" | "error";
let response: Status = "success";
```

## Interface

Interfaces are similar to type aliases, except they only apply to object types and support extension and declaration merging.

```
interface IUser  {
  name: string;
  age: number
}

const user: IUser = {
  name: "MdHabibullah",
  age: 26
}

```

## Type VS Interface

Both type and interface can be extended, but only interfaces support declaration merging. Only type aliases support union and intersection types.Classes can implement either.

### Declaration Merging of Interface

One of the most important feature of interface is declaration marging. If we declare the interface using the same name multiple times it will function as a single one declared one.

```
interface IUser {
  id: number
}
interface IUser {
  name: string;
}
interface IUser {
  age: number;
}
```

The interface **_IUser_** behaves as it declared like this one

```
interface IUser {
  id: number;
  name: string;
  age: number;
}

```

This is known as declaration marging of interface.

### When to use type or interface

We will use **_type alias_** when working with

- Union types
- Intersection types
- Tuples
- Mapped types

We should use interface for objects, type for everything else.

We will use **_interface_** when working with

- Data models and object structures.
- Object-oriented programming
- Public library APIs

## Conclusion

Type aliases and interfaces are the fundamenal tools of TypeScript. Interface helps in big data containg objects, a list of data object etc. And type alias can be used in almost every situations.
