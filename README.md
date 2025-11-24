
# Playwright BDD POM (TypeScript) - Saucedemo 
## Overview
This repository contains a Playwright + TypeScript + Cucumber BDD framework using Page Object Model (POM) for https://www.saucedemo.com/.

## Install
1. Node.js (v18+) and npm installed
2. Run:
   ```
   npm install
   npm run install:playwright or npx playwright install
   ```

## Run BDD tests (Cucumber)
```
to run a tagged scenario: npx cucumber-js --tags "@smoke"; node generate-html-report.js
to run all tests in a feature file: npx cucumber-js features/login.feature
to run in a speific browser in headed mode: $env:BROWSER='edge' ,  npx cucumber-js -p headed --tags "@sortproducts"
to run parallelly in 2 browsers: $env:BROWSER='firefox'; npx cucumber-js -p headed --tags "@sortproducts" ; $env:BROWSER='chromium'; npx cucumber-js -p headed --tags "@sortproducts"
to run a scenario based on line number : npx cucumber-js features/login.feature:12
to run the tests excluding the ones which has specif tag: npx cucumber-js --tags "not @smoke"
to generate html report: node generate-html-report.js
```