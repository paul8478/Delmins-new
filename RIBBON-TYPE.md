# Adding React Bits Pro "Ribbon Type"

Not installed yet. It needs your license key and internet access.

1. Copy `.env.example` to `.env.local` and put your key after `REACTBITS_LICENSE_KEY=`.
2. Run:

       npm install
       npx shadcn@latest add @reactbits-starter/ribbon-type-tw

3. In `src/App.jsx`, import the file that the command creates (use the path and export name it shows), for example:

       import RibbonType from "@/components/react-bits/ribbon-type";

4. Put this between the features section and the favorites section:

       <div style={{ height: 320 }}>
         <RibbonType
           text="SNACK SMARTER  LIVE BRIGHTER"
           separator="•"
           colors={["#3b1d1c", "#f8c630"]}
           fontFamily="P, sans-serif"
           fontWeight={700}
           path="wave"
           ribbons={2}
         />
       </div>

The prop names come from https://pro.reactbits.dev/docs/components/ribbon-type . The import path, export name and value formats are not confirmed.

The registry addresses in `components.json` come from a third-party write-up. Compare them with https://pro.reactbits.dev/docs/installation .
