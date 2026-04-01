# Request Flow Analysis: 404 Error for /clb/page

## Root Cause

**The `/slink` prefix is breaking mock routes matching.**

The actual HTTP request being made:
```
GET https://gw.ript.vn/slink/clb/page?page=1&limit=10&condition=%7B%7D
```

The mock handler expecting:
```
GET /clb/page
```

## Complete Request Flow

### 1. **Hook → useInitModel** 
   - Location: [src/hooks/useInitModel.tsx](src/hooks/useInitModel.tsx#L75)
   - Builds payload with these params:
     ```
     {
       page: 1,
       limit: 10,
       condition: {},    // Empty object - becomes %7B%7D when URL encoded
       filters: [],
       sort: undefined,
       ... other params
     }
     ```

### 2. **Service → useInitService**
   - Location: [src/hooks/useInitService.tsx](src/hooks/useInitService.tsx)
   - `getService()` method constructs URL:
     ```typescript
     const finalPath = `${finalIp}/${url}/${path ?? ''}`;
     return axios.get(finalPath, { params: payload });
     ```
   - Where:
     - `finalIp` = `ip3` = `ipRoot + 'slink'`
     - `url` = `'clb'`
     - `path` = `'page'`

### 3. **IP Root Configuration**
   - Location: [src/utils/ip.ts](src/utils/ip.ts#L3)
   - Property: `ipRoot = APP_CONFIG_IP_ROOT`
   - .env Value: `APP_CONFIG_IP_ROOT=https://gw.ript.vn/`
   - Final `ip3`: `https://gw.ript.vn/slink`

### 4. **URL Being Requested**
   ```
   https://gw.ript.vn/slink/clb/page
   ```
   - Base: `https://gw.ript.vn/`
   - Prefix: `slink` (from ip3 construction)
   - Route: `clb/page`
   - Params: `?page=1&limit=10&condition=%7B%7D`

### 5. **Mock Handler Mismatch**
   - Location: [mock/club.ts](mock/club.ts#L44)
   - Defined as: `'GET /clb/page'`
   - Expects to match: `/clb/page` (without `/slink` prefix)
   - **FAILS BECAUSE**: The `/slink` prefix is NOT in the route definition

### 6. **Axios Configuration**
   - Location: [src/utils/axios.ts](src/utils/axios.ts)
   - **No request interceptors** to strip the `/slink` prefix
   - **No prefix rewriting** for local dev
   - Response interceptor only handles errors, doesn't affect routing

## Parameters Being Added

The `condition` parameter has a special problematic behavior:

```typescript
// From useInitModel (line ~60):
[fieldNameCondtion ?? 'condition']: {
  ...condition,
  ...paramCondition,
},
```

- `fieldNameCondtion` defaults to `'condition'` if not specified
- `condition` state defaults to empty object `{}`
- This creates: `condition: {}` → URL encoded as `condition=%7B%7D`

## Configuration Chain

```
.env: APP_CONFIG_IP_ROOT=https://gw.ript.vn/
  ↓
config.ts: No proxy override (proxy is commented out)
  ↓
src/utils/ip.ts: ipRoot = APP_CONFIG_IP_ROOT
  ↓
src/utils/ip.ts: ip3 = ipRoot + 'slink'  [CREATES /slink PREFIX]
  ↓
src/hooks/useInitService.tsx: finalPath = `${ip3}/${url}/${path}`
  ↓
Result: https://gw.ript.vn/slink/clb/page
```

## Why Only Production Works

- **Production**: APP_CONFIG_IP_ROOT points to API gateway, `/slink/` prefix is correct for actual API
- **Dev with Mocks**: APP_CONFIG_IP_ROOT still points to production gateway, but mocks intercept at `/clb/page` (without prefix)
- **Mismatch**: Mocks can't match requests that include `/slink/` prefix

## Fix Required

The mock handlers in `mock/club.ts` and `mock/registration.ts` must be updated to include the `/slink` prefix:

```diff
- 'GET /clb/page': (req: Request, res: Response) => {
+ 'GET /slink/clb/page': (req: Request, res: Response) => {
```

Or change the IP configuration for development to not include the prefix when using mocks.
