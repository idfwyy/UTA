import {defineConfig} from 'vite'
export default defineConfig({base:'./',assetsInclude:['**/*.vrm','**/*.gz','**/*.bin'],build:{assetsInlineLimit:0,target:'es2022'}})
