# ProofID Bounty Programs

## Overview
ProofID is a blockchain-based identity platform that uses SSI as security model. In order to build more use cases and get involvement, we're introducing a simple bounty program thru this repository for those who wants to build companion apps, or tools on top of the proofid platform using the SDKs

Go to the [issues](https://github.com/proof-id/proofid-tech-bounty/new/main) tab to learn more

## Registration and Login Example

This repository includes a small browser example for the registration and login
bounty in [issue #1](https://github.com/proof-id/proofid-tech-bounty/issues/1).
It is dependency-free so developers can open it directly or serve it from any
static file server.

### Files

- `examples/register.html` - registration form
- `examples/login.html` - login form
- `examples/js/proofid-sdk-adapter.js` - single integration point for the
  ProofID browser SDK
- `examples/js/mock-proofid-sdk.js` - local-only mock SDK for testing the UI
- `examples/js/register.js` and `examples/js/login.js` - page controllers
- `examples/js/form-utils.js` - shared form helpers
- `examples/styles.css` - shared styles

### Run locally

```bash
python3 -m http.server 4173
```

Then open:

- `http://localhost:4173/examples/register.html?mock=1`
- `http://localhost:4173/examples/login.html?mock=1`

The `mock=1` query string enables the local mock SDK and stores test users in
`localStorage`. Remove `mock=1` when testing with the real ProofID browser SDK.

### Connect the real ProofID SDK

Add the official SDK script tag above the page controller script in
`examples/register.html` and `examples/login.html`, then update only
`examples/js/proofid-sdk-adapter.js` if the SDK exposes different method names.

The adapter already checks common browser globals such as `window.ProofID`,
`window.ProofId`, and `window.proofid`, and normalizes registration/login
responses into a predictable shape for the UI.
