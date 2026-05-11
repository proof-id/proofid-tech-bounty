# ProofID Bounty Programs 

## Overview
ProofID is a blockchain-based identity platform that uses SSI as security model. In order to build more use cases and get involvement, we're introducing a simple bounty program thru this repository for those who wants to build companion apps, or tools on top of the proofid platform using the SDKs

Go to the [issues](https://github.com/proof-id/proofid-tech-bounty/new/main) tab to learn more

## Registration and Login Frontend Example

This repository includes a small browser-only sample for issue #1:

- `examples/register.html` - simple registration screen
- `examples/login.html` - simple login screen
- `examples/js/proofid-client.js` - thin ProofID SDK adapter
- `examples/js/register.js` - registration form behavior
- `examples/js/login.js` - login form behavior

The sample keeps the UI logic separate from the ProofID SDK calls. At the time
this example was added, the linked SDK documentation domain did not resolve, so
the adapter detects a loaded `window.ProofID` / `window.proofid` SDK object and
fails with a clear setup error when the SDK is not present. Once the current SDK
entry points are confirmed, update only `examples/js/proofid-client.js`.

### Run Locally

Serve the repository with any static file server, then open the examples:

```sh
python -m http.server 8080
```

- Registration: `http://localhost:8080/examples/register.html`
- Login: `http://localhost:8080/examples/login.html`

If the SDK is provided as a browser bundle, add its `<script>` tag before the
example scripts in each HTML file.
