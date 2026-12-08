[Codewars Kata Link](https://www.codewars.com/kata/595249fc10b69f4f7a000003)

## Description

[Query string](https://en.wikipedia.org/wiki/Query_string) is a way to _serialize_ object, which is used in HTTP requests. You may see it in URL:

```typescript
codewars.com/kata/search/?q=querystring
```

The part `q=querystring` represents that parameter `q` has value `querystring`. Also sometimes querystring used in HTTP POST body:

```typescript
POST /api/users
Content-Type: application/x-www-form-urlencoded

username=warrior&kyu=1&age=28
```

The string `username=warrior&kyu=1&age=28` represents an entity (user in this example) with username equals warrior, kyu equals 1 and age equals 28. The entity may be represented as object:

```typescript
{
  "username": "warrior",
  "kyu": 1,
  "age": 28
}
```

Sometimes there are more than one value for property:

```typescript
{
  "name": "shirt",
  "colors": [ "white", "black" ]
}
```

Then it represents as repeated param:

```typescript
name=shirt&colors=white&colors=black
```

So, your task is to write a function that convert an object to query string:

```typescript
toQueryString({ foo: 1, bar: [2, 3] }); // => "foo=1&bar=2&bar=3"
```

Next you may enjoy kata [Objectify a URL Query String](https://www.codewars.com/kata/objectify-a-url-query-string).
