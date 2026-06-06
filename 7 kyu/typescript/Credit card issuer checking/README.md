[Codewars Kata Link](https://www.codewars.com/kata/5701e43f86306a615c001868)

## Description

Given a credit card number we can determine who the issuer/vendor is with a few basic knowns.

Complete the function `getIssuer()` that will use the values shown below to determine the card issuer for a given card number. If the number cannot be matched then the function should return the string `Unknown`.

Where `Issuer` is defined with the following enum type.

```typescript
enum Issuer {
  VISA = "VISA",
  AMEX = "AMEX",
  Mastercard = "Mastercard",
  Discover = "Discover",
  Unknown = "Unknown",
}
```

### Examples
