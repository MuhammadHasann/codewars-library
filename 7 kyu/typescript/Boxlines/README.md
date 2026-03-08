[Codewars Kata Link](https://www.codewars.com/kata/6129095b201d6b000e5a33f0)

## Description

#### Boxlines

Given a `X*Y*Z` box built by arranging `1*1*1` unit boxes, write a function `f(X,Y,Z)` that returns the number of edges (hence, **boxlines**) of length 1 (both inside and outside of the box)

#### Notes

- Adjacent unit boxes share the same edges, so a `2*1*1` box will have 20 edges, not 24 edges
- `X`, `Y` and `Z` are strictly positive, and can go as large as `2^16 - 1`

<svg viewBox="-10 -10 780 582" xmlns="http://www.w3.org/2000/svg" width="600">

<polygon points="286 27 2 61.5 25.5 411 250.5 536.5 527.5 418.5 541.5 59 286 27" opacity="0.5" fill="#8dd43b"></polygon>
<polygon points="286 27 493 2 748.5 23.5 722.5 334 527.5 418.5 541.5 59 286 27" opacity="0.5" fill="#aa27e1"></polygon>

<g style="fill:none;stroke-linecap:round;stroke-miterlimit:10;stroke-width:10px;">
  <g stroke="#66b">
    <line y2="411" x2="25.5" y1="329.5" x1="288.5"/>
    <line y2="329.5" x2="288.5" y1="268.5" x1="485"/>
    <line y2="268.5" x2="485" y1="334" x1="722.5"/>
    <line y2="418.5" x2="527.5" y1="329.5" x1="288.5"/>
    <line y2="268.5" x2="485" y1="2" x1="493"/>
    <line y2="329.5" x2="288.5" y1="27" x1="286"/>
  </g>

  <g stroke="#337">
    <line y2="109" x2="243" y1="61.5" x1="2"/>
    <line y2="109" x2="243" y1="536.5" x1="250.5"/>
    <line y2="536.5" x2="250.5" y1="411" x1="25.5"/>
    <line y2="411" x2="25.5" y1="61.5" x1="2"/>
    <line y2="334" x2="722.5" y1="418.5" x1="527.5"/>
    <line y2="418.5" x2="527.5" y1="536.5" x1="250.5"/>
    <line y2="27" x2="286" y1="59" x1="541.5"/>
    <line y2="59" x2="541.5" y1="109" x1="243"/>
    <line y2="23.5" x2="748.5" y1="334" x1="722.5"/>
    <line y2="23.5" x2="748.5" y1="2" x1="493"/>
    <line y2="23.5" x2="748.5" y1="59" x1="541.5"/>
    <line y2="59" x2="541.5" y1="418.5" x1="527.5"/>
    <line y2="27" x2="286" y1="61.5" x1="2"/>
    <line y2="27" x2="286" y1="2" x1="493"/>
  </g>
</g>

</svg>

#### Example

The following is a diagram of a `2*1*1` box. Count how many line segments you can see!

_~~Interactive~~ <sup>No longer interactive :(</sup> diagram made by [@awesomead](https://www.codewars.com/users/awesomead)_

This is my first kata, so I hope every one will enjoy it <3
