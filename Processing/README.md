# Processing

## LexiSearch – Processing Tier

## Overview

The processing tier handles the main functionality of LexiSearch, 
including retrieving product information, keyword searching, advanced filtering, 
and sorting. JavaScript was used to implement the processing logic and communicate 
with the user interface.

## Files
### searchEngine.js

Handles basic keyword searching.

Handles advanced filtering by category, color, size, and price.

Sorts products by price and newest.

Returns matching products to the user interface.

### productService.js

Connects to the DummyJSON API.

Retrieves product information.

Filters out non-clothing products.

Converts product information into a format that LexiSearch can use.

### Technologies Used

JavaScript

DummyJSON REST API

JSON

### How It Works

The user enters a keyword or selects filters through the user interface. The processing tier processes the information and returns the matching products to be displayed on the website.

The processing tier runs directly in the browser and does not require a local server. An internet connection is required to retrieve products from the DummyJSON API.

### Future Improvements

Connect the processing tier to the SQLite database.

Implement permanent inventory updates.

Support custom keyword management.

Implement customer and admin authentication.