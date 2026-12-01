# Type Hierarchy

## Introduction

- Top types : any, unknown

- Second layer types:
  - core types : strings, number
  - Unit Types : void
  - Nullish Type : null
- Third Layer Types
  - Literal Types: "Pending", "admin"
  - Unit sub-type: undefined
- Bottom type : never

### The chain of types are:

- Top types -> Core Types : strings, number -> Literal Types: "Pending", "admin" -> Bottom Type : never
- Top types -> Unit Types : void -> Unit sub-type: undefined -> Bottom Type : never
- Top types -> Nullish Type : null -> Bottom type : never

### "any" type
This is the top or the parent type of all other types. We should avoid using "any" in the production code as it bypass type safety.

```
const value: any = 100;
```

### "unknown" type
When we migrate from JavaScript, we use "unknown" to get type safety. When we work with the data from unknown or external sources (like APIs, user input), we use "unknown" type.

#### Key differences between "unknown" and "any" Type

We do not have to type check before using a "any" type data but we must type check "unknown" type. We can not access the properties of an "unknown" type without type checking.

### "never" type
We can use "never" type to a function that never return ( always throw an error or enter an infinite loop). The type guards that never pass type checking should be "never" type. We use "never" type in generic types to indicate certain cases are impossible. 

```
const throwError(message: string): never{
  throw new Error(message);
}
```

## Unknown Is Always Preferred Over "any" Type
We prefer "unknown" over "any" because "unknown" force us to implement type checking and provides type safety but "any" does not. 

So, we preferr "unknown" type when handling external API responses, user input etc. 

### Conculation
"Unknown" type provides the flexibility like "any" type without compromising type safety. 