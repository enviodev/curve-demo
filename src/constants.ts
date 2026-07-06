// Hardcoded stablecoins treated as $1. Used to bootstrap the USD pricing
// graph: any token paired with one of these in a Curve cryptoswap pool gets
// its usdPrice derived from the swap ratio. WETH/WBTC aren't listed here —
// they get priced via tricrypto pools where coin 0 is a stablecoin.
//
// Addresses are lower-cased for membership checks.

export const STABLECOINS: Record<number, Set<string>> = {
  // Ethereum mainnet
  1: new Set(
    [
      "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", // USDC
      "0xdAC17F958D2ee523a2206206994597C13D831ec7", // USDT
      "0x6B175474E89094C44Da98b954EedeAC495271d0F", // DAI
      "0x853d955aCEf822Db058eb8505911ED77F175b99e", // FRAX
      "0xf939E0A03FB07F59A73314E73794Be0E57ac1b4E", // crvUSD
      "0x0000000000085d4780B73119b644AE5ecd22b376", // TUSD
      "0x4c9EDD5852cd905f086C759E8383e09bff1E68B3", // USDe
      "0x8E870D67F660D95d5be530380D0eC0bd388289E1", // USDP (Pax Dollar)
      "0x6c3ea9036406852006290770BEdFcAbA0e23A0e8", // PYUSD
      "0x056Fd409E1d7A124BD7017459dFEa2F387b6d5Cd", // GUSD
      "0x99D8a9C45b2ecA8864373A26D1459e3Dff1e17F3", // MIM
      "0x57Ab1ec28D129707052df4dF418D58a2D46d5f51", // sUSD
    ].map((a) => a.toLowerCase()),
  ),
  // Arbitrum
  42161: new Set(
    [
      "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", // USDC (native)
      "0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8", // USDC.e (bridged)
      "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", // USDT
      "0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1", // DAI
      "0x17FC002b466eEc40DaE837Fc4bE5c67993ddBd6F", // FRAX
      "0x498Bf2B1e120FeD3ad3D42EA2165E9b73f99C1e5", // crvUSD
      "0x5d3a1Ff2b6BAb83b63cd9AD0787074081a52ef34", // USDe
      "0x4D15a3A2286D883AF0AA1B3f21367843FAc63E07", // TUSD
      // L2 stablecoin anchors Curve prices ~$1 (aArbUSDC / aave & bridged variants)
      "0x625e7708f30ca75bfd92586e17077590c60eb4cd",
      "0x6ab707aca953edaefbc4fd23ba73294241490620",
      "0x82e64f49ed5ec1bc6e43dad4fc8af9bb3a2312ee",
      "0xd74f5255d557944cf7dd0e45ff521520002d5748",
      "0x88dfaaabaf06f3a41d2606ea98bc8eda109abebb",
      "0xdce765f021410b3266aa0053c93cb4535f1e12e0",
      "0xa4de7d0498a339a14f28c4f7d6ccaeb4a935d9d8",
      "0xf6328e49b1aa09955a6607dafd6e72e135a29739",
      "0x61fd85c6f7109337e61799a9c0a89d72db216c26",
      "0xcaec28b32c6bd814996ae9f451f5909ffd5cd736",
      "0xb8275fb7ec58106e13b912ab6c0fa586e7c4a197",
      "0x26c358f7c5fedb20a6ddef108cd91efb6b8da0cb",
      "0x724dc807b04555b71ed48a6896b6f41593b8c637",
      "0xb9f2df7902412b261de02138bffea1e75ea16c04",
      "0x3c4303523c7759cc34ad342d4879e8efe4b45ac0",
      "0xd7ed4443c0493d54f3ca784114bacb126b0cf58c",
      "0xd14018ca65f6f3043c42641f5301cbeada34ab60",
      "0x7c574174da4b2be3f705c6244b4bfa0815a8b3ed",
      "0xe0c4361d0286989721d3f34792ac3f9b2b5ca8d4",
      "0xafb5b36f526eb6655f71899e25f46bdc4864a5df",
      "0xa1da87794e7a492387f0af71b66155660a9dc30d",
      "0x0fa2654b46dc80c00e293197889835eb57100fd7",
      "0xbf8947a60367005ed729e118de70ad7eaceeb3a5",
    ].map((a) => a.toLowerCase()),
  ),
  // Optimism (10) — L2 stablecoin anchors (Curve prices ~$1)
  10: new Set(
    [
      "0x82e64f49ed5ec1bc6e43dad4fc8af9bb3a2312ee",
      "0x625e7708f30ca75bfd92586e17077590c60eb4cd",
      "0x6ab707aca953edaefbc4fd23ba73294241490620",
      "0x1be7b35052c817ccf1d37b7c6f49302c552a7408",
      "0xb83ec1507a109c350ecd4a186ab412b28e811693",
      "0x03569cc076654f82679c4ba2124d64774781b01d",
      "0x9dabae7274d28a45f0b65bf8ed201a5731492ca0",
    ].map((a) => a.toLowerCase()),
  ),
  // Polygon (137) — L2 stablecoin anchors (Curve prices ~$1)
  137: new Set(
    [
      "0x27f8d03b3a2196956ed754badc28d73be8830a6e",
      "0x1a13f4ca1d028320a707d99520abfefca3998b7f",
      "0x60d55f02a771d515e077c9c2403a1ef324885cec",
      "0xdab529f40e671a1d4bf91361c21bf9f0c9712ab7",
      "0x9fffb2f49adfc231b44ddcff3ffcf0e81b06430a",
      "0x1ddcaa4ed761428ae348befc6718bcb12e63bfaa",
      "0x625e7708f30ca75bfd92586e17077590c60eb4cd",
      "0x82e64f49ed5ec1bc6e43dad4fc8af9bb3a2312ee",
      "0x08ad99fb3f9f262853b54613249b4064901bd358",
      "0x6ab707aca953edaefbc4fd23ba73294241490620",
      "0xfdcc3dd6671eab0709a4c0f3f53de9a333d80798",
      "0xe52509181feb30eb4979e29ec70d50fd5c44d590",
      "0x93db264ee9c42092dc963517885be167b5bf62db",
      "0x24bcb624082325eff357621a07353a0e38c054f0",
      "0x72bc3f3c6b3738a14c8f55a40ccef569b78509f6",
      "0x59d9356e565ab3a36dd77763fc0d87feaf85508c",
      "0xa4d94019934d8333ef880abffbf2fdd611c762bd",
      "0xa8d394fe7380b8ce6145d5f85e6ac22d4e91acde",
      "0xf383ef2d31e1d4a19b3e04ca2937db6a8da9f229",
      "0x43c8fbc10742d0d64f64735d406ca32ee41f8096",
      "0x80eede496655fb9047dd39d9f418d5483ed600df",
      "0x0d930d467a4fa78605106aaa570b1a1042afca23",
      "0xc011a7e12a19f7b1f670d46f03b03f3342e82dfb",
      "0x781fb7f6d845e3be129289833b04d43aa8558c42",
      "0xeea5ae4decab565fc8ee449d07ae8ca10fb1e36e",
    ].map((a) => a.toLowerCase()),
  ),
  // Gnosis Chain (100) — L2 stablecoin anchors (Curve prices ~$1)
  100: new Set(
    [
      "0xe91d153e0b41518a2ce8dd3d7944fa863463a97d",
      "0x1337bedc9d22ecbe766df105c9623922a27963ec",
      "0xdd96b45877d0e8361a4ddb732da741e97f3191ff",
      "0xd5fe5f651dde69f6fc444d123f2c0cfb804542cd",
      "0xa3d55d8a8eaf40db56b44fc30a916ed614f927d4",
      "0x2993bd6da994378eadf1a5ba5c9017fdfc92f111",
      "0xa555d5344f6fb6c65da19e403cb4c1ec4a1a5ee3",
      "0xc6ed4f520f6a4e4dc27273509239b7f8a68d2068",
    ].map((a) => a.toLowerCase()),
  ),
  // BNB Smart Chain (56) — L2 stablecoin anchors (Curve prices ~$1)
  56: new Set(
    [
      "0xf8401644b7999d73580dc82f299cfde6f104218a",
      "0xe9e7cea3dedca5984780bafc599bd69add087d56",
      "0xa850d98e3e469d5dc553909d5539677ce1b2cb79",
      "0xe2db1b9ae82c7dbe0050c4fe56c579832d97f9d5",
      "0x49d5cc521f75e13fa8eb4e89e9d381352c897c96",
      "0x0fb12a05749b75d8e4f2d83636f15d73f8b3080a",
      "0x7b93b044efa3727f25bab5c292bdb4b0d8c1f549",
      "0x22d8fb01b1e46bf842881d398793a24b5e1e38e4",
    ].map((a) => a.toLowerCase()),
  ),
  // Fantom (250) — L2 stablecoin anchors (Curve prices ~$1)
  250: new Set(
    [
      "0x07e6332dd090d287d3489245038daf987955dcfb",
      "0x940f41f0ec9ba1a34cf001cc03347ac092f5f6b5",
    ].map((a) => a.toLowerCase()),
  ),
  // Avalanche (43114) — L2 stablecoin anchors (Curve prices ~$1)
  43114: new Set(
    [
      "0x47afa96cdc9fab46904a55a6ad4bf6660b53c38a",
      "0x46a51127c3ce23fb7ab1de06226147f446e4a857",
      "0x532e6537fea298397212f09a61e03311686f548e",
      "0x82e64f49ed5ec1bc6e43dad4fc8af9bb3a2312ee",
      "0x625e7708f30ca75bfd92586e17077590c60eb4cd",
      "0x6ab707aca953edaefbc4fd23ba73294241490620",
      "0x0974d9d3bc463fa17497aafc3a87535553298fbe",
      "0xc741b23ab912caeba652ef61715d74cdf9a98410",
      "0x6807ed4369d9399847f306d7d835538915fa749d",
      "0xc25ff1af397b76252d6975b4d7649b35c0e60f69",
      "0x18cb11c9f2b6f45a7ac0a95efd322ed4cf9eeebf",
      "0x943df430f7f9f734ec7625b561dc5e17a173adf8",
      "0x19860ccb0a68fd4213ab9d8266f7bbf05a8dde98",
      "0xc5fa5669e326da8b2c35540257cd48811f40a36b",
      "0xad270b7ccf1025d79dd5bb08051b7fee8020c1ef",
      "0x37e72ff1f16d0e96b965bedb8fe444f0e9ec26bb",
      "0x9ee1963f05553ef838604dd39403be21cef26aa4",
      "0x86ff09db814ac346a7c6fe2cd648f27706d1d470",
    ].map((a) => a.toLowerCase()),
  ),
  // Base (8453) — L2 stablecoin anchors (Curve prices ~$1)
  8453: new Set(
    [
      "0x7f41c86974d2e1c537d5ee3112274f4b479b7b7b",
      "0xdb4b22537c4d946fb6c78e31ff3decdbc8c5c9f8",
      "0x4e4e78130c6e0726d83e931763ca2cb668b031be",
      "0x85483696cc9970ad9edd786b2c5ef735f38d156f",
      "0xc0d3700000987c99b3c9009069e4f8413fd22330",
      "0x174f28775913126f649680ed67f5bbd871bec4af",
      "0xb2f050fb276ecfcb77c9ca1ce92d8914750a41fb",
      "0xbb819d845b573b5d7c538f5b85057160cfb5f313",
      "0x526728dbc96689597f85ae4cd716d4f7fccbae9d",
      "0xcea7de485cf3b69cf3d5f7dfadf9e1df31303988",
      "0xd9e38d724cc5ee983bc0fd0ce35c3eb20417b673",
      "0x58f8afd6f6499b02e68cb8964fd1d3da3afb9465",
      "0xcf58a2fec96ffdf11b0dfa1ed15433b488485cf3",
      "0x0487694d04b2473b1239cbbcf4dd1b8c14f40e2b",
      "0x0d877dc7c8fa3ad980dfdb18b48ec9f8768359c4",
      "0xa8cf99f2572500a9df5cd794c0e24f132448adde",
      "0x26c358f7c5fedb20a6ddef108cd91efb6b8da0cb",
      "0x9bc2c28df6560c343d3fa9c152bed80d4511dead",
      "0x93dc5cb35627a759848c7a7f0079ea7b49e435a5",
      "0xfb11a3faf41145f81d87e1c026cc69373115dc87",
      "0x9dd76a07fb1f50642cf5ae9a4b40404ebcb06633",
    ].map((a) => a.toLowerCase()),
  ),
  // Fraxtal (252) — L2 stablecoin anchors (Curve prices ~$1)
  252: new Set(
    [
      "0x50e52d7cf91eb4e38a28d9cf4c554e9dc37753f0",
      "0x00000000efe302beaa2b3e6e1b18d08d69a9012a",
    ].map((a) => a.toLowerCase()),
  ),
  // Sonic (146) — L2 stablecoin anchors (Curve prices ~$1)
  146: new Set(
    [
      "0x9fb76f7ce5fceaa2c42887ff441d46095e494206",
      "0xf1232a1ab5661abdd6e02c6d8ac9940a23bb0b84",
      "0xd3dc6b2c947f1bca4d4a85114b34a71985606cd2",
      "0x4772d2e014f9fc3a820c444e3313968e9a5c8121",
      "0x31eff255ab5a4bcb8a133c5b4e85bc39951a4894",
      "0x41a5477364bf60d8936b90310fecfda79593304e",
      "0x08417cdb7f52a5021bb4eb6e0deaf3f295c3f182",
      "0x4871c910877c4e89f72ec355ff709b2543c00375",
      "0xf05a207442f14e446b0e32b12d2043bfc68cb1c9",
      "0x8ed344e89527c6ce382fd1e23b4d6d4c2865b6a9",
      "0x000000000eccff26b795f73fb0a70d48da657fef",
      "0x5d15b6d7796e1f7cc0889da783f7fb2ec3fb4171",
      "0x2d3f674795b6bc91233567c25b6af530e27150d6",
      "0x7f1548636071d2f540a871c7c32006657ff03908",
    ].map((a) => a.toLowerCase()),
  ),
};

export function isStablecoin(chainId: number, address: string): boolean {
  return STABLECOINS[chainId]?.has(address.toLowerCase()) ?? false;
}

// Canonical USD-pegged stablecoin symbols, recognised on EVERY chain. The
// address-based STABLECOINS list only covered mainnet/arbitrum, so on the L2s
// the real USDC/USDT got a garbage swap-derived price (BSC USDC read $3,926,
// polygon USDC $287,660) and every pool inherited that scale — while fantom/avax
// had no anchor at all and read $0. Pinning these to $1 by symbol gives the
// price graph correct anchors on all chains. Only rock-solid ~$1 tokens here —
// NOT yield-bearing wrappers (scrvUSD / sfrxUSD / sDAI / sUSDe).
export const STABLE_SYMBOLS: Set<string> = new Set([
  "crvUSD", "USDC", "USDT", "DAI", "USDC.e", "USDbC", "USDT.e", "DAI.e",
  "USDT0", "USD₮0", "FRAX", "frxUSD", "USDe", "GHO", "USDS", "LUSD", "TUSD",
  "USDP", "PYUSD", "USD0", "sUSD", "RLUSD", "USDD", "USDL", "deUSD", "USDtb",
  "MIM", "DOLA", "USDX", "USDa",
]);

export function isStableSymbol(symbol: string): boolean {
  return STABLE_SYMBOLS.has(symbol);
}

// Tokens the swap-derived price graph mis-prices badly enough to inflate pool
// TVL. We refuse to derive a price for them, refuse to price other tokens off
// them, and count them as $0 in TVL (see pricing.ts). Addresses lower-cased for
// membership checks (mirrors STABLECOINS).
export const BLACKLIST: Record<number, Set<string>> = {
  // Ethereum mainnet
  1: new Set(
    [
      "0x166c293f2e3b180f00b25e82ad5b592a7c8f4d3d", // ₿Gold
      "0xb38d44c98e001195c017f6ef7645b5737579080f", // FLY
      "0xf951e335afb289353dc249e82926178eac7ded78", // swETH
      "0xc3ade5ace1bbb033ccae8177c12ecbfa16bd6a9d", // InswETH
      // iBBT-based synthetic junk pools surfaced once CRYPTO_V1 pools were
      // indexed — both coins mispriced × huge balances (iREAL-f $8.35B,
      // DRACHMAE-f $1.37B, iGTEC-f $581M, iQUINTA-f). The relative TVL clamp
      // can't catch both-sides-inflated pools; blacklisting the coins zeroes them.
      "0x691c25c461dafc47792b6e4d674fbb637bca1c6f", // iBBT
      "0x04a289fe4ce5fa87a76f58d0214340fb5893a58c", // REAL
      "0x2915acaa744e36befb3c539c3d99a7f82ad8e6c9", // GRD
      "0x30e193bd3f52713d5562cf316f35115034525f44", // GTEC
      "0x3d5a15a9d8ea1d76a32cd70eea882968992d8d95", // QUINTA
    ].map((a) => a.toLowerCase()),
  ),
  // Arbitrum (42161) — fake USDT scams (decimals 18) our STABLE_SYMBOLS pinned to
  // $1; formed a bogus $19.7B USDT/USDT pool. Neither is the canonical USDT.
  42161: new Set(
    [
      "0xffaf4c3975e0f2871516081d48921376622f93f4",
      "0x422e3b839e0bcf7c9dbc7df39329e9380096149c",
      "0xb42f7e18c347285ca1adbe5390dc2df3e694e749", // Unitos.net fake USDT (cross-chain)
      "0x755d6688ad74661add2fb29212ef9153d40fca46", // 2BTC-f (Curve omits; inflated arb total)
      "0x050c24dbf1eec17babe5fc585f06116a259cc77a", // IBTC (Curve omits)
      "0xc15b9db0ee5b1b7fb8800a644457207f482e260d", // rtETH (dead — Curve $0.027, we $3488)
      "0xc5d88a4408774e9e10fd50e9816da7287437af65", // fake USDT (18-dec) paired w/ Unitos in USDT.uni
    ].map((a) => a.toLowerCase()),
  ),
  // BNB Smart Chain (56) — curated junk Curve prices ~$0
  56: new Set(
    [
      "0xc9f5955f6da20e44a068f3d58fb2404f56f9a6f2",
      "0x0e62d3be6a88301839755bbfbe76040f33395372", // "BTC" in Uint-Key pool Curve omits
      "0x558f3c06abed4ddd8b2ec92afafddfbe88c12fc4", // fake USDT (18-dec) paired w/ it — inflated pool to $8.9M (bsc 9.6x)
    ].map((a) => a.toLowerCase()),
  ),
  // Polygon (137) — curated junk Curve prices ~$0
  137: new Set(
    [
      "0x6ae7dfc73e0dde2aa99ac063dcf7e8a63265108c",
      "0x431d5dff03120afa4bdf332c61a6e1766ef37bdb",
      "0xaa91cdd7abb47f821cf07a2d38cc8668deaf1bdc",
      "0xe8dcea7fb2baf7a9f4d9af608f06d78a687f8d9a",
      "0x8343091f2499fd4b6174a46d067a920a3b851ff9",
      "0x03a97594aa5ece130e2e956fc0ced2fea8ed8989",
      "0x3a58a54c066fdc0f2d55fc9c89f0415c92ebf3c4",
      "0xfff13f7df6db0811a45b162d5ca742f970888ee0", // JUSDC (wrapped-USDC junk, DERIVED $601)
      "0x5a5e9c6363a8b74c8216f542fb1fdfd0163a8825", // wUSDC (DERIVED $555 — $460B bogus pool)
      "0x361a5a4993493ce00f61c32d4ecca5512b82ce90", // SDT (Curve $0.087, we $325k)
      "0xf92e707841293c4b07fd96ae380cf431434fd809", // WLBTC (Curve omits)
      "0x8a8a6569918d1770f6688a1cb2fdceda2769ad50", // BTC-C (Curve omits)
      "0xfbecfb7b87752aa28383a5ac1e9d9e05e0526017", // EMI (Curve $0.056, we $68.9k)
      "0x292e98e28def186273b907b6b80031888584bbb0", // cEUR (Curve omits, we $9.3k)
      "0x8df3aad3a84da6b69a4da8aec3ea40d9091b2ac4", // amWMATIC (Curve $0.074, we $6k)
      // fake/test stablecoins pinned $1 in test pools stableDai + susdcmusdm (polygon 1.63x)
      "0x6c39ac2c5b0e711fc77604dc14786ce9452a55a8", // fake USDT
      "0xe3bde534c194e94e94fec250f05297bd17dfea89", // fake USDT
      "0x18c72de2078def018332a9c9fcc16b6cecf5ede0", // fake USDC
      "0x01d198ebe35e3895abe1076f7c561fcf87ba46de", // "Staging USDC for Test"
    ].map((a) => a.toLowerCase()),
  ),
  // Fantom (250) — curated junk Curve prices ~$0
  250: new Set(
    [
      "0x2a624cbf110a82090fef95ca2729570273b54efe",
    ].map((a) => a.toLowerCase()),
  ),
  // Base (8453) — curated junk Curve prices ~$0
  8453: new Set(
    [
      "0xc31389794ffac23331e0d9f611b7953f90aa5fdc",
      "0xb42f7e18c347285ca1adbe5390dc2df3e694e749", // Unitos.net fake USDT (cross-chain)
      "0xc5d88a4408774e9e10fd50e9816da7287437af65", // fake USDT (18-dec) — its $59.8M USDT.uni pool = base's 5x
    ].map((a) => a.toLowerCase()),
  ),
  // Avalanche (43114) — curated junk Curve prices ~$0
  43114: new Set(
    [
      "0xf14f4ce569cb3679e99d5059909e23b07bd2f387",
      "0x5c49b268c9841aff1cc3b0a418ff5c3442ee3f3b",
    ].map((a) => a.toLowerCase()),
  ),
  // Fraxtal (252) — Unitos.net fake USDT ($171M USDT.uni pool) + BTC/ETH pools Curve omits
  252: new Set(
    [
      "0xb42f7e18c347285ca1adbe5390dc2df3e694e749",
      "0xfe2a4651b142b96eb6c6edff61c1333e0cab4bb0", // ABTC (Curve omits; inflated fraxtal total)
      "0xbec43dc6cedf0203dc59b12140a2a6e497474a0c", // SuperABTC (Curve omits)
      "0x78a94ad53520c42ba6e8fa8e6df0f465dae90de4", // asfrxETH (Curve omits)
      "0x3facf94d4242fd9526a6216ea9c10842bd1f307a", // BobrCRV (Curve omits)
      "0xc5d88a4408774e9e10fd50e9816da7287437af65", // fake USDT (18-dec) paired w/ Unitos in USDT.uni
    ].map((a) => a.toLowerCase()),
  ),
};

export function isBlacklisted(chainId: number, address: string): boolean {
  return BLACKLIST[chainId]?.has(address.toLowerCase()) ?? false;
}

export function tokenId(chainId: number, address: string): string {
  return `${chainId}_${address.toLowerCase()}`;
}
