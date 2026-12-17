(() => {
  'use strict';
  const KEY = 'misha-atlas-image-review-v1';
  const defaults = Object.fromEntries(["review-absolut-ads-5", "review-absolut-ads-12", "review-absolut-ads-15", "review-absolut-ads-16", "review-absolut-ads-17", "review-absolut-ads-18", "review-absolut-ads-19", "review-absolut-ads-20", "review-absolut-ads-21", "review-absolut-ads-22", "review-absolut-ads-23", "review-absolut-ads-24", "review-absolut-ads-25", "review-absolut-ads-26", "review-thinking2512-079-00", "review-classics-122", "review-classics-134", "review-classics-135", "review-abs-city-final-5", "review-abs-city-final-10", "review-abs-city-final-11", "review-abs-city-final-13", "review-abs-city-final-14", "review-abs-city-final-15", "review-abs-city-final-16", "review-abs-city-final-17", "review-abs-city-final-18", "review-abs-city-final-19", "review-abs-city-final-20", "review-abs-city-final-21", "review-abs-city-final-22", "review-abs-city-final-23", "review-abs-city-final-24", "review-abs-city-final-26", "review-abs-city-final-27", "review-abs-city-final-28", "review-abs-city-final-29", "review-abs-city-final-31", "review-abs-city-final-32", "review-abs-city-final-33", "review-abs-city-final-34", "review-abs-city-final-35", "review-abs-city-final-36", "review-abs-city-final-37", "review-abs-city-final-38", "review-abs-city-final-39", "review-abs-city-final-40"].map(id => [id, {status:'approved', category:23, kind:'unknown'}]));
  // Individually reviewed assignments; an existing browser decision always takes precedence.
  defaults['review-print-grand-9'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-c12177728f5178b9959f0e80'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9465e5ba4b78ca16e7e3d81f'] = {status:'approved', category:1000100000, kind:'unknown'};
  defaults['brand-export-57c5981d709a9785c8d41678'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-42a211ed2218fc5d616bacd2'] = {status:'approved', category:5, kind:'unknown'};
  defaults['brand-export-cd41d816a912610c41f00154'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-8b0940f8a489f9440d17c55f'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-9576250725963dc5a3fa583f'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-c74bc690b75714d94fe08c77'] = {status:'approved', category:1000100000, kind:'unknown'};
  defaults['brand-export-1cd8714a9d85e9c147ef4919'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-41faa40bd3ce3b0804972ea4'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-0e5c3a26a488670eb43afbf9'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-e1dd26e1758741e25af08b87'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-ce670db14ae31d48b12c5863'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-97d7f88007bfd77084d82395'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-19a987e68caa42bcc66907b0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-286f60c110e5e880f490a962'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-826cd33e0f3112ae13440b5e'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-3e3d43a87e3ec3c39c9d984a'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-48f848ff9cf0c3070bbb515e'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-665693b438c91b44c77f5dcc'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c28079738c7852dbebf31025'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-a3377555722763bcfede373b'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-f17e104efd0fca47b70133d4'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-1da3529cf2f6d37182bbdfcc'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-e413bf0d6498ee90bf4acb7f'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-f493f9f72492d4c77326d7d8'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-2ecaa0fdaa7ffba04b7aa179'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-7c5179390a7b20cb9bccf394'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-26cdfb0bd7894c0eea920966'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-b72af3777ad74e0130a7fb5c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c2260192814602636662a777'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-724c005d5794dcb3274a9806'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-276fa4bc4bdbd17330c7f7fb'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-dbe867b314a385815fea9e41'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-74c59db790f5631bb77387fc'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-44078d9983987d8bbcea954b'] = {status:'approved', category:1000100000, kind:'unknown'};
  defaults['brand-export-fce992315fa018cdbe9417c5'] = {status:'approved', category:1000100000, kind:'unknown'};
  defaults['brand-export-6852968bcf2cfa98c53f21fb'] = {status:'approved', category:1000100000, kind:'unknown'};
  defaults['brand-export-e3df4040130e9f6fe53f0bc1'] = {status:'approved', category:1000100000, kind:'unknown'};
  defaults['brand-export-e6b0dddc55408415b98aa40f'] = {status:'approved', category:31, kind:'unknown'};
  defaults['brand-export-d7ce81f23e6dfca3deb1583f'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-7cc0bbcb223031c8a4a98620'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-61e905da618189a0f19f9507'] = {status:'approved', category:22, kind:'unknown'};
  defaults['brand-export-2d2b898f266e2fd42b86af3f'] = {status:'approved', category:22, kind:'unknown'};
  defaults['brand-export-a20d655ec9013ef1e5ccce83'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-0c311519713d92f3fc969214'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-97f70ea8164c8a8e1e073df1'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-8d01ce32f3d240df8dbd5296'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-5a9a47c10e5a37589bc00552'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-ca2e3be3fc5751f9949bc3d7'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-6cc50aeb8486dfb61254a3b4'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-576ad78a14a2c29dd9cd5de5'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-2f0fad06b701ddec071db9ea'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-ceea7f5d4b2b47e29b37d5ae'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-5aa16fe17bfe1bb0bb4976d0'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-e70dcaeba4f39213d4ad2f74'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-0b5063330aa003ed5ad3f1a2'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-450a84249ec3e414b1b21e76'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-4abac9498fc4c54754dcb36a'] = {status:'approved', category:1000100000, kind:'unknown'};
  defaults['brand-export-04b43f35296ead0853e8bbd2'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-7849a545ee96c5c82548a5be'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-38a1e2e4597acafa7ec406b5'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a10057a13dc095b6d47c26bc'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-80e45359e34495288b081b1e'] = {status:'approved', category:1000100000, kind:'unknown'};
  defaults['brand-export-4d67a6c64be58b15474d038b'] = {status:'approved', category:1000100000, kind:'unknown'};
  defaults['brand-export-41047f5dea6cbce161e6d210'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-f302f840d9b151320f9127b6'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-b60cd1661bf35ec572c52bc8'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-dead0e23e8fa3b72373e4989'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2d0fe6ff91417a4f19c80c82'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-c3a2662003691b867202796e'] = {status:'approved', category:23, kind:'unknown'};
  defaults['brand-export-0a84080e4cfc64656483002a'] = {status:'approved', category:13, kind:'unknown'};
  defaults['brand-export-7602e43b8d2c0eb8aad3d067'] = {status:'approved', category:23, kind:'unknown'};
  defaults['brand-export-6983b7055292209c10489deb'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-3e6fd0c7e5fb235f1ba59bf1'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a3b057bb9a1732630d0645f2'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-6c5c87c517302977f600473a'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-3e4f79932de552524b40c402'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-ea26f8e75745494052a7a33f'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-4bafc91a0cf67119e92f29e6'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-98d401a2253c625a40be9baf'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-86367a2890181b5d58909bf3'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-55b1e5fcf941191c4546bd49'] = {status:'approved', category:10, kind:'unknown'};
  // A different city view in the Citroën typography series, not a duplicate.
  defaults['brand-export-e1a0f882c1604f2921aac8fc'] = {status:'approved', category:3, kind:'unknown'};
  defaults['brand-export-f01b3e15fc59dda0da17eef4'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-ce21051138da59a0dda5ee80'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-a9770dcc87b8a5cd7dbfad97'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-bb3647a82592b2b3f1c31876'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-e318646a06929771f0354d79'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-9c2c5d687007bb4b42601c9c'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-50b8c6eb616a4df234faa322'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-4d88fc1dcefeebeccac67f05'] = {status:'approved', category:15, kind:'unknown'};
  // Reviewed: implied action and product exaggeration.
  defaults['brand-export-dc9b813c1cbca3dcf25b456a'] = {status:'approved', category:10, kind:'ad'};
  defaults['brand-export-804cd58df79deb57e2e2206b'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-fa69f9fac2fc5d58086bf28d'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-af1e6270dff3219f049a28da'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-6313426bb22575674631ba5f'] = {status:'approved', category:10, kind:'unknown'};
  // Reviewed: motorcycle, text-led and graphic campaigns.
  defaults['brand-export-38a534d140782d848b7c2de5'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-bd3a88821ed466e5d1492fc0'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-3073098c9c34f4e22aaf7eec'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-20824d8af8da46cec89488d7'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-9be741bc62d0e220593a642d'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-fe1d141dece38d950c0be268'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-fd0f0b1654f38f157bc366e3'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-18058bb07f5bd51e0d798b3c'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-253808900aa851802deb5c2c'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-bdccfdcc52f1b0a7f52c5ece'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-c6db3e58cd3c508e1b99b816'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-7b2760db35da261c4cd0ad77'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-608480f468286a9a74adbfa8'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-f4f18ff36b99c7fae97784f5'] = {status:'approved', category:2, kind:'unknown'};
  // Reviewed: environmental campaigns, creative media and product analogies.
  defaults['brand-export-f70ddc30c90335c6398acf95'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-df11844d16f2d868d7e6e3c1'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-db9531e155e3c68de29dff20'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-1279ea5cf19df3c862d04289'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-fb137bef706d2db435deccf6'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-23796cef5e6b083383a63b84'] = {status:'approved', category:3, kind:'unknown'};
  defaults['brand-export-cb3c08679ea42fb6f9ae3a09'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-1f971d930bc4c856d624ceac'] = {status:'approved', category:3, kind:'unknown'};
  defaults['brand-export-b6de7fd8ecca9cc4717f3352'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-aabf8ed3ec57aff814b9d3c2'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-89c749134ef3c9a960ae8cb4'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-f0fa8efe16bdd06cd4cf1bb5'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-bbb154244d50fcb18285dbf3'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-1927b1fc782e07fcf74d899f'] = {status:'approved', category:4, kind:'unknown'};
  // Reviewed: print format and wildlife conservation campaigns.
  defaults['brand-export-c4ecee2fa6edb114047d2fcf'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-e22e20717111219c0ed05a6a'] = {status:'approved', category:4, kind:'ad'};
  defaults['brand-export-9faa84bc847c4081ab3773bd'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-cb91c84476e8940cce4ecd34'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-12a7bc827b6b7cefdc40ae39'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-e8f1350e555106d0caf1e974'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-bf7214f6ff78b8fc57e44e5d'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-dd054cbc8b4f0c0d09981b00'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-df02f0bba87f1f2166b34feb'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-a18cda50d5a807da71528bc2'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9fab64c62e51e5b5f76b16e1'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-76457297a6f6edad36ad5b7e'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-5846a458624b8c5681cf2154'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-bf3570bcea261e9026e3cb70'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-dc93a9ea9d83f38038836f68'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-55e66c0e311c0b59c382d305'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-03080a842b5bdad62f196b5d'] = {status:'approved', category:17, kind:'unknown'};
  // Reviewed: interactive print, product metaphors and public-interest campaigns.
  defaults['brand-export-bcd8cef2515b0431bf80028a'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-a7c04b10c184c51843ab2605'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-ab53871635a84c0cd8f305ab'] = {status:'approved', category:4, kind:'ad'};
  defaults['brand-export-cd8b8ae4dd0294b7883dca50'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-bc6996b0011cd4333f778869'] = {status:'approved', category:10, kind:'ad'};
  defaults['brand-export-4a863783eab04a187bd35e77'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-0d2ad19d8f9400b6c2fbf79f'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-763b81594b267de56657989c'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-b010b2824296252ba275304a'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-0ebc93747cf67e479ab3d768'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-0db77f83ebe957536eab8117'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-4f6bc213a25f3346ea1f16e0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-ff104ea9d5bca810c6f7e171'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-511e03a77b1af7e54bdc45d5'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-6fcf5e6da809fc5bbc7bb42c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-60d794dff676c88617551056'] = {status:'approved', category:4, kind:'ad'};
  // Reviewed: motoring ads, analogies and interactive magazine executions.
  defaults['brand-export-1cd4f387750a6f186d562937'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-97d655865c2a3a54e8f00f6b'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9efb5713fadc4cfbb3071e9f'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-05ba3b179f4b5908c3a13a5d'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-bf934cc8e30740bc4468d444'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-e94ce9a9c117f320e8ad7ef2'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-cac5adb0a225bcab4658f63c'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-bb924e990fb44a55ce0d59c2'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-8b1c3acc804f05d9249cfb01'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-bf694b138a45830e2705c95c'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-4adfef4e0b68996f3bf75276'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-a6bf96d54229a32edf2024b9'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-de3b4b368583d2328fd9c55c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-0ad2c21d6ee738e00e579b48'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-9f1a2279261323c8a5952f24'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-6b413edf70422ab1a0eff215'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-495d46ea01a66a4feaba8e8a'] = {status:'approved', category:26, kind:'unknown'};
  // Reviewed: Volkswagen campaign images and comparative outdoor concepts.
  defaults['brand-export-1f1f5fbf5d4b65121f0ebc61'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a4b582701f90822362564caa'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-a394d3dfcc431be893b97524'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-2601e3968ea63f81fd0428a6'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-4e3fdd4ff692bd5d9ddcac91'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-5afef73f6d3633c3a41552a9'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-e098439ce07acd2c19664045'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-33e667c6d578b8ea747667af'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-d2d93d4985331d0c6af1a9f8'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-6bd71db079573300b01bd8ca'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-085af831ebb10d3f04ccc221'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-5064cf1b36887d98e995467e'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-8e03e2533ed90cd9a3461723'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-d4891265a8be19a73cca3eec'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-7b4e34c3bb3824dc16404ad0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2daabd10f89170f0a5777830'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-c3fc09a44d717639d1299060'] = {status:'approved', category:15, kind:'unknown'};
  // Reviewed: print formats, vehicle advertising and social campaigns.
  defaults['brand-export-3f1bad0fc8b940f401cc8bc9'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-8d64b6e8844ba2fe7fcaf7ae'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-b55abb010e08422676b22646'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-ba5e5a201c3a76d3ca3b088a'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-1c00cc22fadaa5c41f4a0062'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-664b44aae4fe1d85e2738f11'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-44da763aa06e57c3bc03dfc6'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-924da9bfa1f661741943023b'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-af62b59200648779066b2c1f'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-5a7675cf6ae2d48cfec7e8eb'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-987174f2eae673cab95957de'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-501cc6b173f5621dedc46b4f'] = {status:'approved', category:8, kind:'unknown'};
  defaults['brand-export-d823039f3d60b9bddb76f1dd'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-01a6fe680b02f77ada1e1449'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-fa0a558febc686471f344086'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-e98a2f3de7e86e18cc23af7d'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-9512be38aa30db1eba03bfb5'] = {status:'approved', category:17, kind:'unknown'};
  // Reviewed: editorial copy, typography and sports campaigns.
  defaults['brand-export-b7800814de6e149ff7633fc8'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-d5e25b6f04282f97db782065'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-107c87fc04aedff9d2c2f562'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-4fa7c1a4c45cbaa2972526a5'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-7c3cc418241ce36ef28d1a81'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-0da410493a65be15aeddc04b'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-fc6eefd1d960a3325f6d4008'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-ca70bbed29faae4ea3d9fc30'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a8e857f9c03b9beab86c9c51'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-3dbb926b5dcba5359768b67e'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-2e60b8f13dc8f12ecca6fb5f'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-43870de7eb6afc3b3e6e00c3'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-2cef47c66a09183670e4cca0'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-1fff1a30cee012ce19ace3c3'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-82e7f1c4895752facb98cd87'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-091f7fde12f7b6f0b92eff60'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-8a69ede8e501ffa84165bf2d'] = {status:'approved', category:12, kind:'unknown'};
  // Reviewed: car, travel and environmental campaign visuals.
  defaults['brand-export-e0cf54fbe349d8eaba55fc6a'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-d35f854409c2709c9f83a458'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-fccec68dfdda3575cd4ab288'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-3e7ab9e454e74867f973a842'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-6c9bbde287f27096dd39a6e2'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-a817e76901ef87f87c3ace12'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2bbc0fc14b9b3b65df63a6ef'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-da40f38d34bc8332b9f55ac5'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-35c442b3a084c8d83b5f6cfd'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-6bbffe884b25bfec92cf4fc5'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-e9cdf17ae1c2a382793c4e8b'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-3308f11a3ef1d454b3ce4b3b'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-75e97a2d2f042bb970397046'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-1587468abc77682d9645663e'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c5097ebacc69aebff111ad67'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-f3b4b20ddc290e3b6bbcaf54'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-c9ee34d512303357ac897a47'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c62535c63382ec695617e7df'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-e3ba5190e93562fd35b95438'] = {status:'approved', category:10, kind:'unknown'};
  // Reviewed: product exaggeration, wordplay and experiential promotions.
  defaults['brand-export-5a2cc87ec86eade244e2032c'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-89c7893686879b53ccf17d32'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-8e2540b83fad1d19aca8ae55'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-fcdcccdb9d35420218d66c5a'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-700ec03fca236782ab8c1101'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-093c940d291d236abb45aac9'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-40d00e936f2ceab00640b527'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-186089a39b0efd50e543e71b'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-32ef828aaa62e642d0f3f453'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-f86ca0f5b23b53c9e777c264'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-4893232e37e15c37add249bc'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-6922ac198935fb77d09be747'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-30c11bc9374a6332baf885c8'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-c8a7217a5e6363061c57f68c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d826d1252e26ec12742d2b83'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-63dddc7f5448b8752ee80164'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-88a5e7ddeb5c05205d889652'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-fdf449aa2e0d06721b37c5b6'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-23e242c68751f4a1f31a30dc'] = {status:'approved', category:10, kind:'unknown'};
  // Reviewed: print, ambient executions and visual exaggeration campaigns.
  defaults['brand-export-a05af1022334c887b995a7d5'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-13490d2c82ca1f264ef3a7d9'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-baa7ad2bf82ec2de518871ca'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-f51918073dac0cd085ec283d'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-e6176fbca5e740a68ab80f5a'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-46e1d7c0b0f5deb21b905841'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-6e96e6d8424fb251d7fd46cf'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-0c0c5359ce7fd20aed0378a3'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-25d97c10e5a3d87dd217c66b'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-c495a6e54710c7a51744eb36'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-2152a815fb33365f4223eaef'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-0a1e5add70e3d169a62cc4cf'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-ab81d41d59fc801a267775a5'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-eedc10025e4bdf66c5cc6a77'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-c94debdda71d5495a21b6faa'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d77733b44740ca4753fd71c7'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-3dd80c2da2a45f2575f67531'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-999152529a3abea570061f9c'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-4487b70acdbfe8283daed493'] = {status:'approved', category:4, kind:'unknown'};
  // Reviewed: product metaphors, animal welfare and environmental campaigns.
  defaults['brand-export-e370bbba900e6e3c088bb99e'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-3972dbd03b207645e88befb2'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-d57d988b6a47abeb6b43d4a3'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-148211871b33346d3ad639d2'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-834650e26c2a67e3d10f4839'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-766b2b7fbc65fad778f9ffa2'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-c20d9d524efb539b56de431c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-ea45ed938350b3d6d1829cdc'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-74e5409ce0bbb5efeed09b98'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-22f591235f970ef092f089b9'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-b05c7a22a636b43eb65a80e0'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-4ad9a00f976cb5e6789532a3'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d47b240ae33270f81472cc78'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-ae09586b798fbe213045b480'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-6e98b6d671dab36461183234'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-a72b957968aca981a31f064a'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-ff702ab606c84d589d676369'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-02eb182b47f251dad6479c14'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-edacb3056aac407b3fa22637'] = {status:'approved', category:4, kind:'unknown'};
  // Reviewed: sports, news, vehicles and public-interest advertising.
  defaults['brand-export-4b13aedad79de985cf3ada0f'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-d45e60b895984a2fb9ee2c3c'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-75f28fbe3fbeb7705147e7a9'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-2525a34df0d68cd94757987a'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-9672072f38e41d8e1f2268eb'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-8015f6f1f08a171561b0f87f'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c86459098fc3073688632d72'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-7894ae7bea070e240bd41781'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2768b9f3c42af0af81de2052'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-187d8e73c751fd411f1d54e7'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-3cb3006519e979b6b878c0e1'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-aacd7c5a7aa29c608c3547ec'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-c33ab69e05eedbacd030f768'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-9637ce867d25f980e5b09e60'] = {status:'approved', category:23, kind:'unknown'};
  defaults['brand-export-e2321a71d1f9a9a638495d91'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-1f6b55cdd9fa53fb868a288a'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-e7b6f43c46f975a9b4aa521c'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-8b90f2d9f970c5d7145c4436'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-385344a6c5b33071a0702834'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-45a45c64490f989d393e9275'] = {status:'approved', category:19, kind:'unknown'};
  // Reviewed: product metaphors, public service messages and outdoor executions.
  defaults['brand-export-04cdeeade623275bf632f354'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-0bfe7d7488b750dd199ca21f'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-c75bb9b6fcdd85e3babe1720'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-76b653ebaf4a9ecedd54c074'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-acbffab1208670095ed657cd'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-309c763a5bb1b9ab2caefbfb'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-a468dda3e960d51bad62b0c2'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-f4086193cb7656f361fa72f5'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-d9845257db646d7ffc03849e'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-8301e58d9e25a33f64ac3a5c'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-3bb291479ad67a57a4a33fad'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-80b924bfbe48095a5ef46590'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-376cb07f9c87a81fc29113ae'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-c93e8e8e2b0e5b2e599f7055'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-4ddb6f73233ad7faa6d4e615'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-d113f9a2a966f01388837ddf'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-e99e9a539eec23c30ed6e91a'] = {status:'approved', category:23, kind:'unknown'};
  defaults['brand-export-e5be5e725ecaf02f73fbd0c9'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-1e96d214761bf6e2bd4e1a70'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-ba502c082f2d4fa93b7881ce'] = {status:'approved', category:2, kind:'unknown'};
  // Reviewed: Renault campaigns, public messages and graphic advertising.
  defaults['brand-export-4fbacad6183d3842b6fd444d'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-3f5d51557d6fc9dc18d79ff7'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-a037482755c3a537982b8313'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-a2f2f17c27f3d3cf7158b988'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-8c7bbc9232f7ca19b68621a0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a167df551235ce41b6cd06ba'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-584f2e9bf7df09e7fa2c64e5'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-157b48ecd90f188a6fa9678c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-efb4ef2d6f9413b7633c51ed'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-0d20579f98c72026fad08545'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a61acfddca50a92be99fe7b3'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-8218850c773e12e767e780f0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a5143cd07ee06520f43b1eb2'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-ec6ea6c032b0645c3ed7f863'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-911d1897041e383d7ed8c02b'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-e06dc7366666111968063eed'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-11c6601c1b7dc3c098d8827f'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-34ab63672d6ad0a92e1f1d66'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-14bacc06c82d2b1e2829e0ef'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d80a84e8f78eb81e359c6be8'] = {status:'approved', category:4, kind:'unknown'};
  // Reviewed: music, visual substitutions and environmental campaigns.
  defaults['brand-export-11e4455162f3f173d4e4b1cc'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-cc57ad8adef82d2577da75fa'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-52d3a4505dc1da2d2fa5169b'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d62d47b5cf71f9d9e5c9af51'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-7ff12b960464a733fa5e1713'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-15230d6964bc64972c1f63c3'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-edc331656fa72b56ddec40ad'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-64c3216c4078cfbe48494a53'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-622a30601f3e08f6840eb20b'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-3d02e2d9c0ffa1b0b4535fa3'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c86075474522ed78ea7ac764'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-a2b522491cfd92ebb5cd3024'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-9d1916823185877780180706'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-46fa0c74ed0bcae462f6f027'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-1170f7488540867be9bc3892'] = {status:'approved', category:11, kind:'unknown'};
  defaults['brand-export-9ae31e0245d88f13e820efd5'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-4eaae2f8cdf274d0cac1074f'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-ecaead230979f16bbbef7a41'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-7d351b911827cdfd6e01e429'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9c5c18ff4af64781c99bd786'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-28ea92a80e88ef3abe048855'] = {status:'approved', category:4, kind:'unknown'};
  // Reviewed: motoring, visual exaggeration and interactive entertainment campaigns.
  defaults['brand-export-88681227622460b5156c6b98'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-82952d812082ebe5aef2232d'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-fc77a7935d6a627381a61fe6'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-26e5b8149302219b11bed71c'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-e3a124f9dab3ad263a6db771'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-712458f1da225bba9dcf26b7'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-5775d9d70dcb1870548770d1'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-c3093f4bfdf67f6d463fd1f2'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-54083f4f23a8f1dccec96410'] = {status:'approved', category:12, kind:'ad'};
  defaults['brand-export-3f53ba9ba95d1ba4f0a9babd'] = {status:'approved', category:12, kind:'ad'};
  defaults['brand-export-ece1da6e4e36d3ebd7bf677a'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-fb9729461cc6d249d4191045'] = {status:'approved', category:13, kind:'unknown'};
  defaults['brand-export-e336a5647475b2f5c5716a13'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-184799e2028b8e9b2fa51388'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-dd97aef2a12f88166bcc4c54'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-06c6b575e33ab87771569a62'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-bbd7e5f144ce6d832319455c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-bdf24263b18d8dbfdc628b5b'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-23a373a201ff194866f69b61'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-394349982b3770b1a667992a'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-de461092f9e34a7e5be5f7b0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d705fc0bc881207a8bc53f29'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-7d025f899300974ce4b52909'] = {status:'approved', category:17, kind:'unknown'};
  // Reviewed: media, optical metaphors, product and environmental campaigns.
  defaults['brand-export-fe5982172f2eaf40aa556cd9'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-316896a6f99cfbf3c159d247'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-c526e8f350377c773f0207b2'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9d9608fae80044ffe0252819'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-e4e4fa9845c0fe49b501401f'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-f56fe80b2a3882d204ab4f11'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-758bc75b2c01074e54568a0c'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-d1f58a26a92dbb08be1a40a1'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-cc89674bbc91d582882aa52e'] = {status:'approved', category:28, kind:'unknown'};
  defaults['brand-export-d77a9b06d1f869aa23b2af18'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-185a5747af932f9460e3981f'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-ad0febf1f2f7112e0c84f59d'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-02e56f7bab7da80d1f39bb02'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-c2d214b0ba17dbcf647f03ed'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-bfb26aaa852f938bccd80c8e'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-6c7ca6debe5748d79d155066'] = {status:'approved', category:23, kind:'unknown'};
  defaults['brand-export-e64486b7b136e45a9bf5f398'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-66cf3c8438fd497fffab52e1'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-75e3ab46d96d3c5a9dd939a4'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-7de4608dd6f5542be5c6bc65'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-3df06a26450069d400d06eee'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-474907f01471cf062649bcc9'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-f92a21adcaf7f0cea1ce0244'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-9c58def479bf60b20fb84a26'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-259dfe8b87be4b1ee228684f'] = {status:'approved', category:4, kind:'unknown'};
  // Reviewed: job ads, social campaigns and visual analogies.
  defaults['brand-export-b2504ff5b26fcc1d71f57100'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-3b17a1d2fc9644f787aaf99f'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-cd567241229e38430619721d'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-41cd357228a2550008061047'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-6913016fdc03c86dda46cd14'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-1e59602bfeb2ec3045005152'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-515dab763ddba2d18f2bab17'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-2a3fa75e3783828baa3b0449'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-71abfd05e0837a1de050c3f6'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-869a10b920e5c625bc68b0bd'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-cfdf0b060fb756f93b58149a'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-d4a36fe8820867867117371f'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-6b764070909919a8024914c2'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-79a5dd806a9ea45f42d53cde'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-d0bb8740ebf6bad8e4520137'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-52d12ce18bd6d7b0f32c20c3'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2134d5077d7c45f2d3e7d304'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-955ec4ce6ddb8b0f6efed571'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-64de17e4dcf346740ba1b6de'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9ab8238cce512ef65beb5828'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-16faef809727d96935d0594c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2b405a1263313383201dba3a'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-43f796a9960f96bc5413489f'] = {status:'approved', category:11, kind:'unknown'};
  defaults['brand-export-ca9b12d0a3769b994eca75b0'] = {status:'approved', category:10, kind:'ad'};
  defaults['brand-export-7c014ca05cfa6080792ce2ec'] = {status:'approved', category:4, kind:'unknown'};
  // Reviewed: environmental design, product metaphors and print campaigns.
  defaults['brand-export-bb56d482dfa75bb23ae487e5'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-3e0bf747cecd805cd32d3305'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d7c6636cdc8730ae59a5bda1'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-745a1bacf65be3543a3fa25f'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9f2cad9cebbd3ce5198d523a'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-87d98f0203acbfb6ccbe6e97'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-0475f549071d8eecd3356bf1'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-7ea7efed688e913267f8c156'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-857415182df765f339940624'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-7340002e3bd6105d08c0454f'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c0bace898c7083ebb249529e'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-e16db47c98831ea2f6d224e3'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-3802701a2690fecac9f35e8c'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-9e0cf25bae612b2b822d1910'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-2e75447b9195a2569e59dc03'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-6a03fbecb7b4b9767c136f47'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-6c610079852cea17e35dc57e'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-a3d2d1f60d15e4b691e6d430'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2a127c30bd2366e544720b5a'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d9edf6171279da8babdc9e3b'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-e3c4b259fefd77f0125b09cc'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-00a235cf1885e8b30dd8b99e'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-72a7c29fb99d5bdab739e37c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-e35bdf6fa027560f8c598c48'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d4b60749fb0e910f1da9f705'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-d3bc5bb42aa1a09c5195a951'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-b9e506c409774e4c186fa7f2'] = {status:'approved', category:10, kind:'unknown'};
  // Reviewed: visual metaphors, product displays, outdoor and fashion campaigns.
  defaults['brand-export-11c4d0c23b0bd1c66dc32fcc'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-164151be6e49e6a499905435'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-83169bbc02599547165d94a0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-fe76f00e504b3dd5857da2ba'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-3de731e7c4c8ad7514f44b32'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-6f5f27cdc90bb92d41c86865'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-344cf5a45963a3b7fd546164'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-5ee2e829a93fe6320a702e22'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-6e79ff251b0e5c6bb49ccac7'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-f8d2a62ce170b4a461a32284'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-b261bcd77b85e462c46af720'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-b1c480c22478e344b86c447b'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-84a3cbca596f6936c6c2a6d3'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-2eefc62e5eb453330bc9a9c7'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-4d8da1334b3870bf29d37264'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-89a438ece98c20579b61bcdc'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-1d11217855d55ccd8c0cb6f6'] = {status:'approved', category:0, kind:'unknown'};
  defaults['brand-export-79baf711424aaf8720ec60e6'] = {status:'approved', category:0, kind:'unknown'};
  defaults['brand-export-c0aa1b6fcba5295efc35a4cb'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-b3a0a1391d74b7c06a435a1a'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-b424ba49288f2ce1526c5455'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-90653f3c0038be6a045e2f07'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-48f3a591e8b64ef286ce2cb9'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-14af9f3c34dfe3e35087ef3e'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-5c62bae8598c9c8898637807'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-ea8d10af7d8c92541ee7a5cf'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-1522c02757df6afe83bd2602'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-81735bad83c50f336ff501dc'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-52a743e1528d8a9812e41933'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-e6eae0c8aa7b60090c368a0f'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9947783162be3638a7710092'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-c235b74f1d48a08479e10c62'] = {status:'approved', category:17, kind:'unknown'};
  // Reviewed: product demonstrations, visual exaggeration and environmental advertising.
  defaults['brand-export-67cea4bbf356349eac060ba7'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-15946a35648b2fbf6b683b9e'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-11453df1f873c8e82eac3962'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-fb6b08e011767a861a1c8c67'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-f70d35fc5fd0428090a470ce'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-658130b7054a0cdc92e0152c'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-342f3fb425df5658d78b4144'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-5ac041e8a6b3dd59b0bc2e99'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-f6fc28965b60f34b1fda2d69'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-63eff10c7c06ee1042957ff9'] = {status:'approved', category:23, kind:'unknown'};
  defaults['brand-export-94e53ca13656cef6e51f87cc'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-ab8c352a838526034ffe619f'] = {status:'approved', category:23, kind:'unknown'};
  defaults['brand-export-b53b0e2d408673b3ee22b338'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-b194fd8c725690f8bd05045a'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-b401f3c1e57405d70d7796a2'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-4136dfd6bf36d671f3b1ccd4'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-97c9c9493f5c5bab26f1f6e7'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-39faba17ff1a4cdcbb0587d4'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-4439660cb3454e1afdf3b4f9'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-d4f2f17755ebf8f1b259fdfa'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-0d2e45ddd0b179dc214445a6'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-68ab7595f981bbfdcb3dfc18'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-68281896b846f90882aab9e7'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-0c3954e1a3e072f3806ad76a'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-e1236798d065c07038a886ef'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-a7ac9aad8e799b3cd29246e1'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-328832a21f683b634894474c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d3ed54ea06af3d7d990636b3'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-e07050867c0af02837625a02'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-f915f5e749a51e224eba3e09'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-a187bbe7bd90b90d8e34b87f'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-cffb9ef9a55d04d0f50f2fad'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-7911d0ad09b27bdf00a911c7'] = {status:'approved', category:10, kind:'unknown'};
  // Reviewed: shipping, car advertising, visual analogies and print campaigns.
  defaults['brand-export-9c9cb2ecd94a5f7d44ce1a56'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-99a70729834265af1929243b'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-0ea580fa0abbf75f39e2cddc'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2afff0903b3da11fd276389d'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-ee9a919062f56e9450a210c3'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-2baa14319ddaeb92f27f3a87'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-bdf75d3d40d42c4ee22a5d60'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-5db636f517f9f3025a276357'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-6ded75f82075964fd1f6910c'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-0c4445d7259d7696c3788a43'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-14832e52ea5f9137e00ce9aa'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-870a6576eb4b7df2d30d82af'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c5bfc9fbc7472ab0222c81d9'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-a7b3b85fb31e1c468bb66a79'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-db6b4ff2b919f19f62b54040'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-d120341300bd5b85792e3ae4'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-e7ad68c7a226e9e5eb4ad66f'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-0ca01604cb32035ebe49e590'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-d665ea50124543da0592e0b1'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d42a285b3bedc01f4ee4e521'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-44dffd51e41ac4c37ecff9bb'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-73927a48991517e45e659557'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-1a720da0a2c66a06744b4189'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-246789d0a3473894f922f128'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-03eb0327cf7b96d63703f13f'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-dbcec8c4084c050f20a6c521'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-1aeeba3e9c4998203acd538b'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-5285813906bfed66be3fafbe'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-317fc58e808232ebfc86d7cc'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-697231d6c7108176eed36b0b'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-7916b50dc9ef47a3eb9f082b'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-8c6612162d0e67dccf469cb6'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-87f1ce8702009882a0251813'] = {status:'approved', category:2, kind:'unknown'};
  // Reviewed: advertising metaphors, seasonal campaigns and outdoor executions.
  defaults['brand-export-85b4e582a53ef9242193fce3'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-2391d08bd479aaf14c9dc023'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-af6367e91c7c2b1b30975df4'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-8a8874a776d3ce4224dcca0f'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-5c1da533a8685f8a2d108467'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-1d160b3f653fb3a3bff3d819'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-0d437e96d540727a17e6f4b3'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-7eec0cefa5ed4bb2c6f3c2d8'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-bea0d28074bd26eca3eada6e'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-ce8b30fce927f8b924629ca3'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-ba6102893b70f546cec2c1f0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-74267cb524bf8751d85b8a47'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-9986d24d6c300b289b393975'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-d3a739096d74424459448540'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-5218cc9cc81868c8da51a1d5'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-a92af1ca87c12aa18622eaf1'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-ddcbd2244f89a859165c21d0'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-a371d05b14771d2284e5e298'] = {status:'approved', category:8, kind:'unknown'};
  defaults['brand-export-23aeb9a27a18649bdfa90616'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-08f419b8a46b58ea058f2dab'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-b9662821b4a2946c879882cc'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-044f755f5d6bed56c6cbfd45'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-2b4bc20a38bab5c22064788a'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-4084e97e1712f5f423b5eb66'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-48375e8c876bde8cb37b2718'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-d0212117896ecc42bad930e6'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d29e3cb3a69fcb8493cc38ea'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-16e0ab0dc6d6f658c6c842ad'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-c974856898b4bcc5c4c7cfdd'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-883cdf7fd57486516382bffb'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-53ef294087bacc2b5099fcfe'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c55864a8a89d634c31da4c10'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-1877adb6187aae3b25600e8c'] = {status:'approved', category:19, kind:'unknown'};
  // Reviewed: illustration, sport, distribution and brand-world metaphors.
  defaults['brand-export-11573da2a2f527343d8efc26'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-6ea120a3b4dddc30712ca58b'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-aad48094e1f51632ed12a9c3'] = {status:'approved', category:31, kind:'unknown'};
  defaults['brand-export-255e77e79aa90f9933631612'] = {status:'approved', category:31, kind:'unknown'};
  defaults['brand-export-a23910002d60cc39a51498e5'] = {status:'approved', category:15, kind:'ad'};
  defaults['brand-export-03aec90a5675ea1e5e3d7041'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-01179676ef73c9fd3152bc6d'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-ddc4d772898eca5d1b1f61bf'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-b1037e8695a9a2d3e288e419'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-77113074f9964a49a84295c0'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-ec580b1ade9e8177743f7347'] = {status:'approved', category:5, kind:'unknown'};
  defaults['brand-export-a0bf4b5fbe52eaf6ac8a95b6'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-696a3b13fe46183f34563bcb'] = {status:'approved', category:14, kind:'unknown'};
  defaults['brand-export-1620eb76ff7b5f56c6265ce8'] = {status:'approved', category:14, kind:'unknown'};
  defaults['brand-export-5c37e6485fe52cc897eac574'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-c8278a754205fdfad7e0d800'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-5f18fc2edbf038c3b1d6b344'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-6d4f8a2db25f97022bfdde3e'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-3e42c2150ec21dee052599f4'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-e28a7e26420768385b82ab39'] = {status:'approved', category:1, kind:'unknown'};
  defaults['brand-export-ffe4d3b07d2e6051e301850c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-888617e02848712ff632c667'] = {status:'approved', category:10, kind:'ad'};
  defaults['brand-export-caccdfc765bb2d14207e61bc'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-301f799821a2520786cd8b04'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-2e8aa908cf7010f23f3bca23'] = {status:'approved', category:17, kind:'unknown'};
  // Reviewed: visual metaphors, delivery ads, film sequences and product exaggerations.
  defaults['brand-export-fadc944d0ff4e6f4e2115310'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-8444dd3f80a8d75b2c7ec86b'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-f1afa728723485a65b0ce9a2'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-07a6cdba2c348dd792c4280d'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-7c29014f8b44b33d1a0fc5ea'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-25c813336bf7f8d5d4b499d7'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-18a19829996c38e9bea55b29'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-8d84e3b80e3d22504d524db1'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-a2a309d2e241e7b6ba81119b'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-b313fadde220e9972313eb29'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-5a8378f78d2fa61c85f03c83'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-3a046f173225943d549495c8'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-a5bd4c38692d20954cd4ad92'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-078668c6264d4f2b6e9ae5b8'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d8625f2aa9dc09b4b917a0ca'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-fe265345329c6bae29c50318'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-0068370cdefd625538108166'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-0ff102c4d0615a8086f43302'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-a2f70b8efdea46cb3bf247b8'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-cc51288d8141e2f02c0fbaad'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-3173719183e4f9572ee65bc2'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-6253c7a64e8b18f49268fbaf'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-b3424ef83b2323b928dce1f0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a51db09d2da8e997e757716f'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-7c04e76c73f8802791ca37aa'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-f5a5e1bbb431c859f0e202c6'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-f992bf02dd23f49452911acf'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-51ea89713da61e0d440bcaea'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-b8c44fe7844eb453e6dd9744'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-0142c613ee8940df4c1e4df6'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-a2986b6866fab75b5e0f01a4'] = {status:'approved', category:3, kind:'unknown'};
  defaults['brand-export-f9d72a6770071b4df66e89bd'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-fda1ef7067da07f6c836c3ca'] = {status:'approved', category:10, kind:'unknown'};
  // Reviewed: charity, vehicle, household and food advertisements.
  defaults['brand-export-81007f51d74e3876ed4ba946'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-103847a017a904c9f0479546'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-689abf3ceb72ed33599fcca5'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-a2484b13fa43cf3bc4aee6c9'] = {status:'approved', category:14, kind:'unknown'};
  defaults['brand-export-1a15b5ee2645763032d859eb'] = {status:'approved', category:14, kind:'unknown'};
  defaults['brand-export-b4ca0b3549ca0f868db75628'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-4bcd6234a8a2b337c0d0ac16'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c6eeaa67a57d98461966d64c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2e3ec801e1e91dbf659a6f6e'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-37a4a16f6b5d3d22e45d18d6'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-c9dd75185f97c586c357f342'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-83e83b359efd21e71b5d2975'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-20ebc9cdacf2b6a884ab6f9a'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-a57f176e972e57750720cbde'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-b074bfe70748ba95b10c8a22'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-0454141486fbd48dfdc538d6'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-d4859dbd1b681ea01ff35ee4'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-d6e08aeebb8fc048112a2d87'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-60a7603412b50aeed77e3355'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-ea87a8b08972294e90055a84'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-e84ccc4665f00d2677824ca2'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-d58fc8451947d2871771c881'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-384c1388114bbccfda930481'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-27911615a19eb8ce0a16987a'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-72139a4d5213a73b0d400c5e'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-aae374b9f9485954e9d45277'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-1d398f0827abfc85e193fc4f'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-48dc134fde2c6220b3ca00e9'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-fa5e49b80e7aa3392c18d518'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-71de1df48f5d2118cb0ae2e9'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-62b080689e27bd848bdcc8e6'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-94454fdd13cc1cde1c6e75c0'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-4525e3a72031116e6e6cfe3c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a5b6549e69a7c74da09bb63a'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-504f6ebc77450c6cf60f48bf'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-0ef5db74677e466555e6688c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9365c1ef29a4817a986a89e2'] = {status:'approved', category:2, kind:'unknown'};
  // Visual duplicate review: retain the higher-resolution Ali and Bajaj images, and one Sony image at equal dimensions.
  defaults['review-brandkey-long-158-706'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-205a6dfbfc024b0508181975'] = {status:'duplicate', category:17, kind:'unknown'};
  defaults['brand-export-2f3e0058e5b78e315b9aec3b'] = {status:'duplicate', category:10, kind:'unknown'};
  defaults['brand-export-c67f8c24595bb38aadefaac1'] = {status:'approved', category:4, kind:'unknown'};
  // Reviewed: Audi metaphors, Axe exaggeration, ambient campaigns and typographic visuals.
  defaults['brand-export-db826759ce19ac5906f8333e'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-a286ee2950bd5dc7eceba3b7'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-1e9ad02eaa7d9b7b0a75723e'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9e7b1c584e8ab8f5a7fb818c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9bfe5b05fed2bcdda9f1b6c6'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-aee5febe7df3d38657c2a564'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-f6c96fec5328d01e50e431a9'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-e4ac1d21801f643f688f5413'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-ab1d78114e5cd197073422a6'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-d639f4dacb3686287e8a78e6'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-f6f414a72a2f5f5346b4a1a8'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-6ed790cfa01491d6f4d5de76'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-453e2b0484dc4cbb94b47108'] = {status:'approved', category:11, kind:'unknown'};
  defaults['brand-export-a6a93999e0497ad63fe8f580'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-624332ebcf4538ac028bf654'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-beed8753f7559f7dcfdd7f79'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-3aede9b447f39067b0caf10e'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-9bed4a911cbf9fcb870baf98'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2e72b3706b64c8845c7276ac'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-5f3b853324e947d6410be83c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-b63cef3ff0f72ecec598711c'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2523be34081b7cd2dbad80f1'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-0366271f3c4bda9e0aa2eb80'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-0d109eee6c73e45fe0711b91'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-b857a059f0696d816e567d1b'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-1f72000205a092ce340577ff'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-a5cd305decb091fa135b84e4'] = {status:'approved', category:27, kind:'unknown'};
  defaults['brand-export-d7ce87cc27a934d1c7030d88'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-5d2446b9328707064b6d7185'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-38b85e796184c86e8c4b7b43'] = {status:'approved', category:27, kind:'unknown'};
  // Reviewed: campaign portraits, ambient executions, optical comparisons and product exaggerations.
  defaults['brand-export-cf9954ecfc0761aec3368242'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-0b0ee6f96a0b3f01783ed343'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-69e46721cc2c47084766624b'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-e2939f1d143aa2b67a7de1bf'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-e2d371c3db367b84876304fe'] = {status:'approved', category:30, kind:'unknown'};
  defaults['brand-export-fce8d8beb00933f3e473c717'] = {status:'approved', category:28, kind:'unknown'};
  defaults['brand-export-809b9227c19c00427f62e067'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-ccafd91f3bf912150ce9cb18'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-7b2a95a88ce3f65b82c80970'] = {status:'approved', category:28, kind:'unknown'};
  defaults['brand-export-70713b95feb4f0af6330de3b'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-f1d87ac650ed84446dd8c2a9'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-6b827c1abbaaa8cfb34ca692'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-ea0be3a19d5c3bce31b33515'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-ccc752f1c4b3f8b22158a71b'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-a9c0f98ae49967a4efc65dfc'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-1c96b424502b648b37c6af78'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-de20f5f7d02f6fbf54271a92'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-02449e81d48d7bbad263b5bb'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-a0571b7b5f3f5e202081da59'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-c47de90e92fad2f1e089a30b'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-9403d4796a36e3ff729351f2'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-11f9f60d54040f0ce96660ac'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-1af4117fcfde4c056b26687a'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-decf73c42dbc56040eecdcd6'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-2cdc26c949c738dbd4a34dc5'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-93a3f194f7e04ea9aaab4681'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-47b313d3241e4381d4919ad6'] = {status:'approved', category:12, kind:'unknown'};
  defaults['brand-export-a934a769d73e82824a4d5468'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-57df60f75d65938d1cf21cbb'] = {status:'approved', category:18, kind:'unknown'};
  defaults['brand-export-52c697ee492eeef78086ac13'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-62b67cc10dfe57575134a9a2'] = {status:'approved', category:8, kind:'unknown'};
  // Reviewed: product and logo transformations, public-interest campaigns and role reversals.
  defaults['brand-export-eeb3c8c27e0026e664595d43'] = {status:'approved', category:0, kind:'unknown'};
  defaults['brand-export-7e99c789ceb5d35259df0ce5'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-2e38b8fb2b65fdb291e40e8e'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-ded9589286cc72f4385ac437'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-4edbc44cc781d015f68c741a'] = {status:'approved', category:4, kind:'ad'};
  defaults['brand-export-71f8882d45937358db02034b'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-76920dfe67e03ca81ebeb338'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-dcdea40e26a086f0230a369a'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-4c1a81286d728833ce5217ae'] = {status:'approved', category:6, kind:'unknown'};
  defaults['brand-export-f30ffb8fe61638ef26a6822a'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-55da05f1b646bb9d2c64e7d6'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-bd5a6073e0265f2f0ccb4af5'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-ee16e92dba62fb69c03f7fe9'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-34c55b519310bc6cd7f49643'] = {status:'approved', category:19, kind:'unknown'};
  defaults['brand-export-3807a48867fcda200fdd1ac3'] = {status:'approved', category:4, kind:'ad'};
  defaults['brand-export-0fb667fcd440a4aa924467ce'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-a2bf7b84d2fafa9a40bd4206'] = {status:'approved', category:0, kind:'unknown'};
  defaults['brand-export-e05752399c546605bffee693'] = {status:'approved', category:0, kind:'unknown'};
  defaults['brand-export-33fd4af7a00d2931f1aa485b'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-1c7a393ed13f252337bcbc58'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-58be3ac1e7e293bca27d217e'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-dfa17c7cf613a620f737c49f'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-913139fdb0e6900116e73301'] = {status:'approved', category:0, kind:'unknown'};
  defaults['brand-export-df01ffb51f8363443a264925'] = {status:'approved', category:10, kind:'unknown'};
  // A dog forms the trunk of a potted tree; a car merges with a shoe.
  for (const id of ['brand-export-e82717ad95477c1cd12cb08e', 'brand-export-7b1a1672f45313f2e80ea5a2']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // A dachshund spans multiple frames in an exaggerated visual.
  defaults['brand-export-75d04be7af38ac71d66a995a'] = {status:'approved', category:10, kind:'unknown'};
  // A sushi diagram is presented as a clean illustration.
  defaults['brand-export-1f48d176f9d5cc5d99acb075'] = {status:'approved', category:28, kind:'unknown'};
  // Lightning is brought into a glass of beer.
  defaults['brand-export-4bf5f43c237fefb8bfc34c54'] = {status:'approved', category:4, kind:'unknown'};
  // Breakfast and coffee are turned into imagined landscapes.
  for (const id of ['brand-export-1828cfaf52ade2fffda56df1', 'brand-export-415e658ff736910f3e208644']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Chocolate itself is sculpted into a dramatic landscape.
  defaults['brand-export-a56563754880be4cd09b6f3f'] = {status:'approved', category:23, kind:'unknown'};
  // The curves of shoe soles become intertwining roads.
  for (const id of ['brand-export-7faf442a0042b691bde34749', 'brand-export-61fcae12fa18e6f177d9f3c7']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // The mosquito-warning campaign uses a propaganda-style illustration.
  defaults['brand-export-502b94d14621dcdbd94a2acf'] = {status:'approved', category:28, kind:'unknown'};
  // Protective equipment brings vehicle safety into the animal world.
  for (const id of ['brand-export-eb28f3553b2b2f0fd1baa58b', 'brand-export-8ea1a757f61a0baf5e9dc627']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Small lamps become part of a firefly and a reindeer scene.
  for (const id of ['brand-export-f243cd2b815e43992f93b25b', 'brand-export-98f88fd80adc9d72905d47f8']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // The McDonald's landscape is executed as a colourful illustration.
  defaults['brand-export-c73e7a08cfe986d67b07cbfb'] = {status:'approved', category:28, kind:'unknown'};
  // A cow borrows an elephant's trunk in the Land Rover visual.
  defaults['brand-export-46ec3315abcd2ea015bb88d4'] = {status:'approved', category:4, kind:'unknown'};
  // The athletes are placed in fantastical mythological scenes.
  for (const id of ['brand-export-796f0908d47f569b898dbe89', 'brand-export-2c5dd16d6f20ba72e32b54f2']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Ordinary bodily and food-related actions are exaggerated in scale and force.
  for (const id of ['brand-export-6e8b89c786581ba065b67505', 'brand-export-c56f3590800ca8bf1bcb10a5']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  // A beach scene is told with a limited-colour illustration.
  defaults['brand-export-434f88c18aa6c848ccc15edc'] = {status:'approved', category:28, kind:'unknown'};
  // A rabbit appears as a magic trick inside an ice tray.
  defaults['brand-export-7283785055ee4e17f1c0bdc8'] = {status:'approved', category:4, kind:'unknown'};
  // Animals and people share surreal peaceful settings in the insurance series.
  for (const id of ['brand-export-1b8724188a19eda61fd01d78', 'brand-export-96b33c544fccbf4cd100afde', 'brand-export-c5988a6301fd84866abe22eb']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // A kangaroo becomes a parent minding a stroller.
  defaults['brand-export-2d791fe8aa823ebd49beb1f8'] = {status:'approved', category:19, kind:'unknown'};
  // Dogs take on the human role of wearing or holding spectacles.
  for (const id of ['brand-export-151987731c4cfceb9741d333', 'brand-export-b6adfc37ded7c482955c931d', 'brand-export-ec4e206f74256f606e0ec1bd', 'brand-export-85e5f94999fd13247ecb34ce']) {
    defaults[id] = {status:'approved', category:19, kind:'unknown'};
  }
  // The tomato assumes the form of a floating balloon.
  defaults['brand-export-12acd6ab30ec008b7010744b'] = {status:'approved', category:2, kind:'unknown'};
  // An environmental campaign connects lamps with the natural world.
  for (const id of ['brand-export-165bca64b24cd274873b721a', 'brand-export-95523856eee9e5994c3069dd']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Guidebook highlights are applied to real city landmarks.
  for (const id of ['brand-export-48261eb3f7bf474d6b73a8be', 'brand-export-9487324bbfb11c9e9aec02ee']) {
    defaults[id] = {status:'approved', category:23, kind:'unknown'};
  }
  // Illustrated figures populate the piano keys in the music campaign.
  for (const id of ['brand-export-147c9e9f3fa70a1c25da2d7a', 'brand-export-722f0fc75d6f623d293b963b']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // A cat adopts a human pose; a cactus wears a knitted scarf.
  for (const id of ['brand-export-b9ee3b8b42a772e2a0f0d6e4', 'brand-export-9ee19edab154a36c0272c8a9']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Book pages become piano keys and text takes the shape of a sphere.
  for (const id of ['brand-export-ce335f46ec4c0801eb71d5be', 'brand-export-4358e6802dd37ef2b264177f']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // A bone becomes linked nunchaku in the sports image.
  defaults['brand-export-140baeafcac6816eae749d21'] = {status:'approved', category:2, kind:'unknown'};
  // The milk carton is imagined playing a trumpet.
  defaults['brand-export-0bcb480be6b5645174859659'] = {status:'approved', category:4, kind:'unknown'};
  // A graphic illustration depicts the climbing shoe and climber.
  defaults['brand-export-718e810b35b58b7e47160703'] = {status:'approved', category:28, kind:'unknown'};
  // Fruit appears at swimming-pool scale around swimmers in the drink campaign.
  for (const id of ['brand-export-a6975866ce136670f6c9b82b', 'brand-export-be4bd8e01d45e36b0ef6f9bd']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  // Metallic fruit dramatizes sensitivity by replacing the familiar material.
  defaults['brand-export-3ac275869c7f52d211aae4fe'] = {status:'approved', category:4, kind:'unknown'};
  // A Diet Coke can doubles as a photographic flash.
  defaults['brand-export-3b11f190beeceeb82e39b51d'] = {status:'approved', category:2, kind:'unknown'};
  // A mirror installation lets people try a tattoo concept on themselves.
  defaults['brand-export-257563f65a240029b0a0584d'] = {status:'approved', category:26, kind:'unknown'};
  // A lollipop stick appears as a cigarette against three contrasting skies.
  for (const id of ['brand-export-74d641b49b6e863e0a39ba3d', 'brand-export-03546f7c4273fc7191d61a69', 'brand-export-86bd2303edf6a63bdfea486d']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Travellers become oversized parcels in the postal campaign.
  for (const id of ['brand-export-09e31d7aed857a5deb1d69e6', 'brand-export-99730693257907a1835e496d', 'brand-export-6b5fd01e4a1486c746bed9ce']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // A sneaker enters the painted world of The Starry Night.
  defaults['brand-export-4c141f5773f15ec2a77f6daf'] = {status:'approved', category:4, kind:'unknown'};
  // Photographic replacements change the appearance of a torso and shirt.
  for (const id of ['brand-export-7b0381a33f87c0e252551a40', 'brand-export-eb36e2a09ac691447cf53611']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // A foldout turns the printed surface into a disaster scene.
  defaults['brand-export-04ad1e93050da66581008529'] = {status:'approved', category:26, kind:'unknown'};
  // A typographic illustration builds the Cherry Cola fantasy.
  defaults['brand-export-fb6e15b60bc765e194fc1e99'] = {status:'approved', category:28, kind:'unknown'};
  // A vehicle and fishing tackle share the same imaginative scene.
  defaults['brand-export-203df7ea4ffade0826f664f8'] = {status:'approved', category:4, kind:'unknown'};
  // A series of small drawn contraptions stages the Burger King idea.
  for (const id of ['brand-export-07cdd96d4e9fa27607c94b8f', 'brand-export-02e9da195bf692fe01f58132', 'brand-export-6fba8fa17c0cc7383fdda6d2']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // Hands and facial features align in the press-freedom campaign.
  for (const id of ['brand-export-53bd8a13d130bc4eb7f13661', 'brand-export-00e0e6a855cef7ed2d6ee966']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // A lipstick impression forms an animal's face.
  defaults['brand-export-25c9cbd2b63161528858ab2a'] = {status:'approved', category:2, kind:'unknown'};
  // Black Betty uses illustrated, graphic compositions across the series.
  for (const id of ['brand-export-c8873142dc8a4e25286b5f5a', 'brand-export-baa9cdab6673ad645d2374d1', 'brand-export-029afb845b25d436c4eb051a']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // BMW imagery combines automotive motifs with herds of horses and zebras.
  for (const id of ['brand-export-6f1ee0ff48f29bf8f84d2f74', 'brand-export-d138215466e1bb9fc687962f']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // The CD package physically transforms into a boomerang.
  defaults['brand-export-2f6946eeeafa06cfa7d35c6d'] = {status:'approved', category:26, kind:'unknown'};
  // Football players emerge from household objects in the BC Lions series.
  for (const id of ['brand-export-8e2ba92ee478bbb390911d27', 'brand-export-da261cae279e556f3339f546', 'brand-export-11b1e3ca0c3b3f91afbb4fcc']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Illustrated diagrams explain the banking journeys.
  for (const id of ['brand-export-6e9c3344e0885021e8098dd3', 'brand-export-dec3927c8678ccc187a4ee81']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // Repeated colourful symbols form a pattern in the Axe execution.
  defaults['brand-export-c046d25a142d5f87c127631a'] = {status:'approved', category:8, kind:'unknown'};
  // Earphone wires trace a city building in the iPod visual.
  defaults['brand-export-9854bf59c608f01dd8b62222'] = {status:'approved', category:2, kind:'unknown'};
  // The missing clothing implies the cleaning result.
  defaults['brand-export-fa102b3a92a050ffe998dd13'] = {status:'approved', category:16, kind:'unknown'};
  // A rainforest is arranged to reveal a human face.
  defaults['brand-export-ee8019a62ef5c36d111ed1ed'] = {status:'approved', category:2, kind:'unknown'};
  // A physical apple dispenser translates the daily health message into an action.
  defaults['brand-export-ec0355f353931f3097f44e0d'] = {status:'approved', category:26, kind:'unknown'};
  // Composite sequences show skateboard movement over time.
  for (const id of ['brand-export-abe2edcd2963a19ef7bea857', 'brand-export-dac524d6313963d54e8f3322', 'brand-export-73aa0926017371e6edae95ab']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  // Detailed illustration is central to the martial-arts and circus executions.
  for (const id of ['brand-export-26df6e887427d231690efa8c', 'brand-export-c835e0db78ba5e906e7e66b8']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // Ordinary window bars evoke imprisonment in the Amnesty series.
  for (const id of ['brand-export-2b4752b4fbf2a0044b4ef70d', 'brand-export-2b01615c7cc69c1d9d07e2b3']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Animal portraits play on impossible human-like eye expressions.
  for (const id of ['brand-export-89055311f4ca96401c88b15e', 'brand-export-cb11ade067834b69e18592cf', 'brand-export-8abcf5a12197332c99060bc7']) {
    defaults[id] = {status:'approved', category:13, kind:'unknown'};
  }
  // Lipstick marks form animal silhouettes in the zoo series.
  for (const id of ['brand-export-c2a6c7c4096bdd3c5cc04fb2', 'brand-export-4c3bd3914182347531a949d0']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // A lion's body visually becomes a cage, joining freedom and captivity.
  defaults['brand-export-4a304d76d10611e34896eca6'] = {status:'approved', category:4, kind:'unknown'};
  // Sewing patterns overlay endangered animals, exposing the fashion connection.
  for (const id of ['brand-export-1d1d9c9a17d44a9ea1fcd19a', 'brand-export-100d619bcf0fd9ebb453c327', 'brand-export-6dff396117bb0df6cb0d003b']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Wildlife is rebuilt from scrap to contrast living nature with recyclable waste.
  for (const id of ['brand-export-85f218d09ac004de55f944bf', 'brand-export-5468df902ded0f7143a90406']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Repeated tiger lettering diminishes like an eye-test chart.
  defaults['brand-export-2d0555c313eb031443e4ebe3'] = {status:'approved', category:20, kind:'unknown'};
  // A giraffe's body is assembled from cut logs.
  defaults['brand-export-7d2900766e4c6c23d7313b49'] = {status:'approved', category:2, kind:'unknown'};
  // Public executions use a slimming poster, bus, shattered display and interactive mirror.
  for (const id of ['brand-export-12fd119af2e61d0baea68a0f', 'brand-export-eed0246183be25cc71995ced', 'brand-export-3bfa395a84ab24ac6b996b0b']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  defaults['brand-export-9a9dca3f0efb3092c781eb29'] = {status:'approved', category:26, kind:'unknown'};
  // The appliance surface is shown peeling away like a protective film.
  for (const id of ['brand-export-e9e5900c3db8d2995667f58c', 'brand-export-daac5d9af9d055c8cc74a2a8']) {
    defaults[id] = {status:'approved', category:23, kind:'unknown'};
  }
  // Human faces appear within scenes of harm to sharks.
  for (const id of ['brand-export-509701b4dd7ba56db4156285', 'brand-export-8b8ed3c27f67bfce90213320']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // The Beetle shares a scene with cartoon-style characters.
  defaults['brand-export-72d8ee06b40fe2b2d3071282'] = {status:'approved', category:4, kind:'unknown'};
  // The Volkswagen emblem becomes a fast-forward symbol.
  defaults['brand-export-d21f4d78c2d30644056714b5'] = {status:'approved', category:0, kind:'unknown'};
  // Fashion products and faces are displayed as a repeated illustrated grid.
  for (const id of ['brand-export-3949b5f2fd2a45e13da5e08f', 'brand-export-6df97d44c99333dc5ba05370']) {
    defaults[id] = {status:'approved', category:8, kind:'unknown'};
  }
  // A green hedge is sculpted into a Volvo silhouette.
  defaults['brand-export-c13b6912e3d67d341e13617c'] = {status:'approved', category:4, kind:'unknown'};
  // A cleaning brush and cloth form a sailboat.
  defaults['brand-export-9eb146acdb96713fe331a550'] = {status:'approved', category:2, kind:'unknown'};
  // Beetle ads blend a real car into cartoon-style scenes.
  for (const id of ['brand-export-597b023a3c80776aeac5192d', 'brand-export-065868f95461060640d4e364']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // A magnifying glass exaggerates the small size of the price.
  defaults['brand-export-256f9557c8a34cd750fdd9da'] = {status:'approved', category:10, kind:'unknown'};
  // Folded paper unfolds from the Volkswagen emblem.
  defaults['brand-export-99383f4f1560b7d368c7a9d4'] = {status:'approved', category:0, kind:'unknown'};
  // A toy box is transported into outer space and an underwater world.
  for (const id of ['brand-export-0a36fe2abcb58cb4035a1920', 'brand-export-6d845cecc08e0c7250eaa01f']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Destination scenes are contained within silhouettes of hands.
  for (const id of ['brand-export-7442f6a8798b40cff73e89af', 'brand-export-fe09fc38a71ccf26d214b5d8', 'brand-export-3770c27bdefefeb66cb5d3af', 'brand-export-a730c92e9267b0a9e5c3ae23']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Cigarettes are assembled into a recognisable portrait.
  defaults['brand-export-ff0fdf2a20f8b5fccccb2044'] = {status:'approved', category:2, kind:'unknown'};
  // A drawn cross-section turns drinking straws into insects.
  defaults['brand-export-eabbef500faf1278542c9111'] = {status:'approved', category:28, kind:'unknown'};
  // Wall, shelter and billboard executions use the outdoor medium itself.
  for (const id of ['brand-export-ce19c45244ca699bb8445f9d', 'brand-export-444a735f8ec7d18e6fd8e687', 'brand-export-ac26d58441404e4528c07bbb']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // Repeated toy bricks form a visual grid towering above the vehicle.
  defaults['brand-export-7670ac4c91202739848aa2ba'] = {status:'approved', category:8, kind:'unknown'};
  // The laptop illuminates a mountain landscape like a dramatic light source.
  defaults['brand-export-a280e66107b2b62d69675900'] = {status:'approved', category:4, kind:'unknown'};
  // A paintbrush becomes an off-road tyre track through the shape of its bristles.
  defaults['brand-export-6a8ae0f499430c6e96750c86'] = {status:'approved', category:2, kind:'unknown'};
  // Martial-arts belts transform everyday obstacles in the Tao of Peace series.
  for (const id of ['brand-export-f9970406ab5130f538c4b316', 'brand-export-5f667b33c0cc6598ded21544', 'brand-export-1dc81df9400f4c9157b84e53']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // An escalator is used as a conveyor belt for sushi imagery.
  defaults['brand-export-62d736b6d5a75e12eac9042d'] = {status:'approved', category:26, kind:'unknown'};
  // The Economist presents its comparison using repeated blocks in a grid.
  defaults['brand-export-f34ecf62c9d9cb12f64add08'] = {status:'approved', category:8, kind:'unknown'};
  // An intricately drawn portrait is the central technique in this execution.
  defaults['brand-export-086b9ad2cc5e30ad6d478de8'] = {status:'approved', category:28, kind:'unknown'};
  // Car polish produces exaggerated mirror-like reflections across different settings.
  for (const id of ['brand-export-56eecc490ff565d943762add', 'brand-export-51954cfc79012511af9fe398', 'brand-export-c5b8ef042e81b2fe1b3bbe69']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  // Liquid splashes take on recognisable human shapes in the festival posters.
  for (const id of ['brand-export-5660d679cb2f7c016310de4f', 'brand-export-ea089c529611a42eb67377b4', 'brand-export-06098c82e9111e0dcb33bead']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // Leaf blowers are placed in absurdly large and unlikely cleanup situations.
  for (const id of ['brand-export-e74d22cfd551c372e41f182d', 'brand-export-8b4b2545c6c653aa8765b914']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  // Scrabble's illustrated worlds reinterpret wordplay through drawings.
  for (const id of ['brand-export-2795585013ff20a84954f3bc', 'brand-export-4c41d50a85b61ca9e3ef487c', 'brand-export-d5c90e40a88dfea6b32a5558', 'brand-export-f4d7f112d2a12eb93b9377ef']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // Everyday objects are arranged into letterforms for Scrabble.
  defaults['brand-export-3cd01ab4aa5ef488dd11be42'] = {status:'approved', category:20, kind:'unknown'};
  // Steam rising from the dishes takes human forms in the restaurant series.
  for (const id of ['brand-export-c5f55946e34101bfbb443aa1', 'brand-export-23e82f912f30fb584fea86af']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // Tree rings become a fingerprint, and a tree canopy resembles a heart.
  for (const id of ['brand-export-64d8979de464ce3474c330be', 'brand-export-58d6319a4ae785bafb81589a']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // The campaign converts a supermarket aisle into a bowling lane.
  defaults['brand-export-72572d066e50b0671356a5a4'] = {status:'approved', category:26, kind:'unknown'};
  // Hand-drawn annotated diagrams explain Pyrex product features.
  for (const id of ['brand-export-a32950a27dd74c0b4d33e473', 'brand-export-a63c0234b88f854a6a41b13a', 'brand-export-7421a21cc700e809a3876778', 'brand-export-5ed8685a875b3ce59737145e', 'brand-export-82e00ebdafee3319a74b1895']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // Floor graphics use the surrounding space to make a first-aid scenario visible.
  for (const id of ['brand-export-29e9b4eed3ca2ccc1a324b8a', 'brand-export-380df57795d0c219dd0d0ed6']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  defaults['brand-export-6160712493e6d4f576b5646e'] = {status:'approved', category:24, kind:'unknown'};
  // Illustrated postal-service scenes use drawing as the primary visual treatment.
  for (const id of ['brand-export-946e72192b0bd51e3a1ba9eb', 'brand-export-b2f1a637c9be548a7887e170']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // Street displays put threatened animals behind a physical fence.
  for (const id of ['brand-export-9a0cf476f0a7fa9ec83aa45d', 'brand-export-e8c373f6b29fe2e58ccf4dfb']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // The delivery box and folding magazine page are integral to their executions.
  for (const id of ['brand-export-4596b5437f2959ab6ea26bf0', 'brand-export-0a9d2b255aa51f5bd960c41d']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  // Panadol capsules reveal miniature factories inside the product.
  for (const id of ['brand-export-c5fe279e6ab0c52b567d0182', 'brand-export-30b04b5efb60919cc66fb702']) {
    defaults[id] = {status:'approved', category:23, kind:'unknown'};
  }
  // The lime forms a figure, and the battery assumes a chilli pepper's shape.
  for (const id of ['brand-export-5d8bf829c936dc9be848d8e5', 'brand-export-012368089f44d6e0f953be32']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  defaults['brand-export-28535ee34281b93effec49b1'] = {status:'approved', category:24, kind:'unknown'};
  // Repeating graphic patterns surround the vehicles in this Nissan series.
  for (const id of ['brand-export-3d5018b44c3d11f6cd09e67d', 'brand-export-76ea6aa9fdc042bb01aec4ea', 'brand-export-8fc72152c256a5cba50d85cd']) {
    defaults[id] = {status:'approved', category:8, kind:'unknown'};
  }
  // Two campaigns use building displays and responsive bus-shelter advertising.
  for (const id of ['brand-export-34b890cac16ddd33d3dc7352', 'brand-export-a4327c08427cb41854279a30']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // The zoom is exaggerated as a huge slingshot across two settings.
  for (const id of ['brand-export-fa21e86fb395a4924eb6f6b1', 'brand-export-98861e58585aa23cb5a7a9a5']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  // Cigarettes assume the forms of a bomb, bullet and knife in an anti-smoking series.
  for (const id of ['brand-export-1a9cd6d77b4742682e1273c3', 'brand-export-609979cf9fba2e3d9ee5ef9d', 'brand-export-102165cf7d10a1676db4a0e3']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // Journalists physically take the place of camera equipment.
  for (const id of ['brand-export-38b86c81f41fa2a6575b9c31', 'brand-export-467fe02ae7d69af5c78d3bda']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Nestlé models a racing car using its wrapped chocolate.
  defaults['brand-export-910bb5e75feec56414c23fc1'] = {status:'approved', category:23, kind:'unknown'};
  // MINI is combined with tailoring, diving and beach imagery in three executions.
  for (const id of ['brand-export-3dddab50fc4618c46cadaf3d', 'brand-export-c4ba36e6012d405afa98313d', 'brand-export-f86500444879d0bece3d61cb']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Eye diagrams tell the story through anatomical illustration.
  for (const id of ['brand-export-e214da86db0751088e47b3b7', 'brand-export-506ac0ef23c8f91bfe6c2c09', 'brand-export-f499426baf55806bedd88644']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // A knitted person embodies the softness of the fabric treatment.
  defaults['brand-export-3ab1059a565e42ffa065e481'] = {status:'approved', category:4, kind:'unknown'};
  // The Martini Asti bottle becomes a rocket crossing distinct environments.
  for (const id of ['brand-export-f5371461ad75a54d60be0f7f', 'brand-export-2e21bf6c526d1cf44a3e9ba7', 'brand-export-f07b66479750655f91714399']) {
    defaults[id] = {status:'approved', category:23, kind:'unknown'};
  }
  // A fork substitutes for Maserati's trident in the emblem.
  defaults['brand-export-3728dce083cbebae8289cb8d'] = {status:'approved', category:0, kind:'unknown'};
  // Mastercard embeds its message in public equipment and a shopping trolley.
  for (const id of ['brand-export-1a28be1c0ebc4c55bce8076c', 'brand-export-49d7e1bd6f8899b1db2777e1']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  // Miniature battles take place inside the throat in the Mebucaine series.
  for (const id of ['brand-export-76c9fd11fd948ca41ae6cac8', 'brand-export-eea63ba4317e859000a35650']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Meat becomes a rock landscape; a bicycle carries a tree through the city.
  for (const id of ['brand-export-af73196e8cc271d44737f2f6', 'brand-export-13f1bc84ebd60e21d9ad1965']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Two Lexus executions turn landscapes into miniature worlds around the car.
  for (const id of ['brand-export-9a89cebd3799d07ea422aedc', 'brand-export-f645790fff9c31e04cb52eaa']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // City buildings are assembled visually as oversized LEGO bricks.
  defaults['brand-export-8cda8065b9cf3b4ed1245da0'] = {status:'approved', category:23, kind:'unknown'};
  // Drawing and animation provide the visual language of the festival and Amnesty posters.
  for (const id of ['brand-export-b0ec4c6c0d7357fa70967db6', 'brand-export-8cf81c67af9ece0cd788f4de']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // Advertisements integrate the image into a vehicle and a street display.
  for (const id of ['brand-export-c69e5c6a5b6cddd24bff9d3d', 'brand-export-656cb3899020be6d74c13b1d']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // The physical crease in the page becomes the skin's wrinkle.
  defaults['brand-export-5b4c044b254581726fe1f6fe'] = {status:'approved', category:26, kind:'unknown'};
  // Roads converge to form sensory organs in the Harley-Davidson series.
  for (const id of ['brand-export-cb1a87430793dc4c236057a3', 'brand-export-6457ef9510486c0ed5b52234', 'brand-export-d0e22d11f1b9310a37ecad69']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // The sandals are integrated into decorative illustrated compositions.
  for (const id of ['brand-export-9ae432a006b491b1978d50f0', 'brand-export-48b6ac29652dfa506855f9d3', 'brand-export-7d73abe9bb6fa8e5de946190']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // A street installation makes a refuse truck part of the message.
  defaults['brand-export-489585cbf5cba8049dfd084a'] = {status:'approved', category:26, kind:'unknown'};
  // Hockey players' unsuitable or absent gear dramatizes the need for donations.
  for (const id of ['brand-export-f737d27dbadd1cdfe2478629', 'brand-export-f737c095d2e7d0060e2c5bf5', 'brand-export-a100da7d9687971af88a66dd']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  // An impossible storm of livestock exaggerates protein content.
  defaults['brand-export-2a68ee208db34192a2bec2bd'] = {status:'approved', category:10, kind:'unknown'};
  // A comic-book cover frames the tyre story as an illustrated adventure.
  defaults['brand-export-74b6e1daa8ea6bee2f4bd6bf'] = {status:'approved', category:28, kind:'unknown'};
  // Crowds form the brain and heart in the drug-prevention series.
  for (const id of ['brand-export-026bfe8ce76c0ebdf9ee0155', 'brand-export-2eba340687c571b7bc8b5cb4']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // Odours become concealed oversized characters within an ordinary room.
  for (const id of ['brand-export-9befb52040a260e2e8e49f28', 'brand-export-c65e9032caa846ced2e17b3d']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Unexpectedly giant animals exaggerate the benefit of a roomy vehicle.
  for (const id of ['brand-export-8d4444e5b1d439664f546663', 'brand-export-3321a8ec3af00894a36ea3ed']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  // Eye-tracking paths become the drawn subjects in the art magazine series.
  for (const id of ['brand-export-065ce3aadd5f677c600e15d1', 'brand-export-4f0234a8bfb0f123b1eec4dc', 'brand-export-9b6186a4749a7e9347b8045a']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // The impossible weightlifting feat exaggerates the athlete's strength.
  defaults['brand-export-58b01ba8af13f5675972875c'] = {status:'approved', category:10, kind:'unknown'};
  // Durex combines a nursery-world stork with a fighter-plane chase.
  defaults['brand-export-02b62465860bf005c0aef179'] = {status:'approved', category:4, kind:'unknown'};
  // Typography and the dancer interact across the festival poster.
  defaults['brand-export-7de5f23e328947dba192c2bc'] = {status:'approved', category:20, kind:'unknown'};
  // Delish tells each surreal food story through dense illustration.
  for (const id of ['brand-export-799148df842961b71e7a5d45', 'brand-export-37d8bee5f7ce9610d469eef2', 'brand-export-5e40fd0b585ef358a744d440']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  // The same street environment is juxtaposed with imagery of the young person's past.
  for (const id of ['brand-export-8cd32490116f4073576ce481', 'brand-export-d589fbbd184c94601899cc2d']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Citroën's chevrons emerge from the matchstick's flame.
  defaults['brand-export-5d4aeb8f91795efbfb09ae6b'] = {status:'approved', category:0, kind:'unknown'};
  // Point-of-sale and Cluedo executions use physical media as part of the idea.
  for (const id of ['brand-export-6ad3b57a40c4df5e1d4704f9', 'brand-export-1d70734d2cb35d2a71cf5118', 'brand-export-880877c95cdbc9557113fe4f', 'brand-export-57799142bcf0f26dd52cd6d3']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  // Coca-Cola's tactile poster and Comedy Central's billboard are outdoor executions.
  for (const id of ['brand-export-0f2d0a2b11d3e009b91e7278', 'brand-export-811883a8d5a6be263b87107d']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // Public installations and facades make the surrounding space part of the execution.
  for (const id of ['brand-export-c2452d32901c69103c90794b', 'brand-export-34d09f0dd1fad07d4328362e', 'brand-export-d439a33e589c0ae46cf85669']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // A donation box uses an interactive physical mechanism to illustrate the cause.
  defaults['brand-export-b3faef3995173710606389b6'] = {status:'approved', category:26, kind:'unknown'};
  // A second, wider photograph documents the same outdoor installation.
  defaults['brand-export-c921b543c7ff67b34650e23b'] = {status:'approved', category:24, kind:'unknown'};
  // An intervention in a public restroom and an oversized shopping cart use physical media.
  for (const id of ['brand-export-6f68f475dec51ff36eb774d3', 'brand-export-9f1588750f1f868a31af68e0']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  // Road damage fills the missing letter in the voting message.
  for (const id of ['brand-export-424b0081b11d478771ea4425', 'brand-export-1cb59fe443f7b0a7f63664b7']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  // Knitted winter clothing wraps fruit for a winter market.
  for (const id of ['brand-export-c0c26104304577e5265a1185', 'brand-export-b184e9217470dce0e3361366']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // A festival bookmark display and a building-sized printer use the outdoor setting.
  for (const id of ['brand-export-330df0059d895a987abeb1be', 'brand-export-fcde3ce0d6c6bdaefb30b42f']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // Interactive packaging, a vending machine and a magazine spread carry the creative idea.
  for (const id of ['brand-export-1b5625753cd03063e8646733', 'brand-export-58c09160a7d63824be45bb09', 'brand-export-05baf75b1e7c9a778ba3b2a4']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  // Ambient messages use a moving walkway, lift and parking spaces.
  for (const id of ['brand-export-1e8c3f716e90cabc92632f9e', 'brand-export-b4f399b60ee528a1b2b7833f', 'brand-export-40e52768f1e160d8624ac9c4']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // BMW contrasts the difficulty of standing out with densely repeated names or people.
  for (const id of ['brand-export-1d97bb065a39170df9647bac', 'brand-export-50d1f948947973171972c97f']) {
    defaults[id] = {status:'approved', category:8, kind:'unknown'};
  }
  // The dog's exaggerated reaction dramatises cornering force.
  defaults['brand-export-732f4dd26e76da2e26f33cb5'] = {status:'approved', category:10, kind:'unknown'};
  // Executions placed on a football pitch, billboards, pavement and building walls.
  for (const id of ['brand-export-9b2feec31f3bec98b63f83ec', 'brand-export-8f8d0b25e06aea285d03b87d', 'brand-export-468a3477693ceb5b80fba1e9', 'brand-export-d990c86cf9e625769f979bce', 'brand-export-9d537517c64164cbe455fbec', 'brand-export-087f4127b8b6e32383c90046', 'brand-export-e504e37214b31b10a43cf6a3', 'brand-export-733aff726cee256fe3d517cc']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // Interactive print and physical activations involving a vending machine and public facilities.
  for (const id of ['brand-export-14b736ec194a405a5ab47601', 'brand-export-51be8e265d73bb6fb881c42c', 'brand-export-75c2e21c5aa882f7e15ebf66']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  // Street executions use walls, benches and pavement to communicate in place.
  for (const id of ['brand-export-e2d5bc1a4feacf4b6ba11ec1', 'brand-export-1400a9d98b8f79cf6ae3fa0d', 'brand-export-9e36f8eb81e85a311b069a86']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // Physical bag and magazine executions make the medium carry the idea.
  for (const id of ['brand-export-94febc674adcf26ca22e05d9', 'brand-export-f840c10476cc5a9b8e1b00eb', 'brand-export-4c0ca3bd6dbffd86eb2a5ff3', 'brand-export-b0ecafa62b34245752976d82']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  // Public installations turn street furniture, a manhole and a facade into the message.
  for (const id of ['brand-export-6f3384e1d05450da4872aa1b', 'brand-export-683f52c0cf3f7dcc3eed2b84', 'brand-export-ebb217281d2f3ea65626e989', 'brand-export-ce3535325fca1f807c501539', 'brand-export-44c3ee1edc4f0d8a93757e85', 'brand-export-dda7ae189817fd537c8be199']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // ANPE presents its figures through densely repeated miniature scenes.
  for (const id of ['brand-export-9fffd06593f31afbc0e294c7', 'brand-export-b749e4e8b361880f632299ca', 'brand-export-6f2977894818c62b470b9df4']) {
    defaults[id] = {status:'approved', category:8, kind:'unknown'};
  }
  // Installations use a building, shelter, public billboard or stairs as their medium.
  for (const id of ['brand-export-f160316f9244b9ad414dfde2', 'brand-export-eefe32b2cff1236bad0f78f4', 'brand-export-8852a596122393e84c265109', 'brand-export-c21610672b4a0796beb5ba27', 'brand-export-7f0e9684770dc2c3ad64e824', 'brand-export-80ba4ffdf5f0835dd90b5a94']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // Physical demonstrations built around a vending machine, a parked car and a shopping trolley.
  for (const id of ['brand-export-a82d3e6fa64979d3f5cc90a2', 'brand-export-7d0affb08114553e357eba71', 'brand-export-5084f5776457d01ed427b20a']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  // Lucky Cat Club: the larger rendition retains more of the same Tom execution.
  defaults['brand-export-bb6f298985dd941a3a40b28e'] = {status:'approved', category:4, kind:'ad'};
  defaults['brand-export-b9f8e4d029974bbccf6dae1a'] = {status:'duplicate', category:4, kind:'ad'};
  // Fruit halves form the resealable zipper in Ziploc's visual analogy.
  for (const id of ['brand-export-cc9ca0352c5bbf2512c97243', 'brand-export-669b37983fac19e1d7008115']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // Zippo exaggerates wind conditions to demonstrate the lighter's resistance.
  for (const id of ['brand-export-b7cd78a729e56459d5b3cfe5', 'brand-export-991f3b1819bf9908da39313a', 'brand-export-695e2ba0fc37fcdb09e5a625']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  // The missing animal in Peugeot's logo communicates wildlife disappearance.
  defaults['brand-export-152347cfc12bef437ed48d96'] = {status:'approved', category:0, kind:'unknown'};
  // Yellow Pages integrates the service into bus shelters and billboards.
  for (const id of ['brand-export-4a337120d9aab56b40dcc9c9', 'brand-export-de9867d820b4334d33a32b83', 'brand-export-aeeb58a288d0a932e1fff7ff']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // Ziploc turns fruit peel into a resealable closure.
  for (const id of ['brand-export-b18d386c86289622573cedba', 'brand-export-0b789ac29dba5f4729eb80da']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  defaults['brand-export-07934fabb4545ee1638460e9'] = {status:'approved', category:26, kind:'unknown'};
  // Displaced polar animals appear as homeless people in urban settings.
  for (const id of ['brand-export-0a81e5e5150a4b699ffef134', 'brand-export-cc88e8cad7b27afa48abb414', 'brand-export-d8a1490e40966c71a0f82cb7']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Schools of fish form a shark and a tree; Earth becomes an ice cream.
  for (const id of ['brand-export-0c171989dae7ab3f2c1bfd7d', 'brand-export-4fcaf177d714d649def0ebb0', 'brand-export-9cd237eb1769a6af5c163285']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // The newspaper and the paper dispenser become part of the message.
  for (const id of ['brand-export-31e06152a9568eb9a50ec5e5', 'brand-export-7306fa69c7d8cbfeae0bacd5']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  // WildAid uses the broken display glass as part of the outdoor execution.
  for (const id of ['brand-export-443c48700bc06abc3455f037', 'brand-export-ae5c11f627985c67f42af039']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  // WMF shows knife precision through improbably intricate carved figures.
  for (const id of ['brand-export-b30e45c7513c2046c75da204', 'brand-export-d4cde74afed07600e2757e37', 'brand-export-045fa766db29af23c94a9fcb']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  // Pencil marks become smoke; pencils stand in for cigarettes.
  for (const id of ['brand-export-e96f2e3afd89ed1b894c67b1', 'brand-export-73055cdba1c68c22b0ad3466']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // Wella: the hair takes the form of a paintbrush.
  for (const id of ['brand-export-f929bda6072c673791c79d9f', 'brand-export-9d35108ed8713416bb764597', 'brand-export-c656629ba65bee3db3f39c53', 'brand-export-0add0b5eeb08d5cf58bc31aa']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // Weru: exaggerated visual demonstration of sound insulation.
  for (const id of ['brand-export-cc6c50f8dec2e4c0856b06da', 'brand-export-1d08f4480091c0e608a9b51f', 'brand-export-1f2b620c35c9af134f8648de', 'brand-export-1f8b0642be54d0c9b1eb8d31', 'brand-export-907afb60ad21c66998e6c333', 'brand-export-eba4de8fa46936ebcbf27476', 'brand-export-9ede97912fb92061fd7a979f', 'brand-export-af02670424e638e7d382df6a', 'brand-export-435b45cf23593e2e3ed142f2']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-214ac462dec5cbc7695bb511', 'brand-export-88cad6562bd82a7bfd9582e4', 'brand-export-ce87b2cbe1abd54db345a213']) {
    defaults[id] = {status:'approved', category:13, kind:'unknown'};
  }
  for (const id of ['brand-export-7cdee4ddd8d33424253c5f01', 'brand-export-29851fcf62bd886704e6997d']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-a5b5a2472cd6ba3667e70b21', 'brand-export-f2af48d0ba27082e04a30651', 'brand-export-effec29aee403c8917f143be']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-8fa3940e0585a07ad2c04b6e', 'brand-export-d56cc38eb6a157f74c0a6f29', 'brand-export-55412648e39f550b3153ffec']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-cf243c8edc3048e481bfbaa0', 'brand-export-b8bf18034ce000e0f8c8e666', 'brand-export-0c4e68303ab2b70f6b765eec']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  for (const id of ['brand-export-5774945526a2028ff9b70184', 'brand-export-24dbde0ad6ee455eb8777b4e', 'brand-export-3d46328e1b841eff34f8bd2b', 'brand-export-866e57c81f589cecf36d8aa0']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  defaults['brand-export-46dbcba6f36fd46a7d77a969'] = {status:'approved', category:26, kind:'unknown'};
  for (const id of ['brand-export-fb2f6840b5fd7e1e273fb4af', 'brand-export-ff24aee6885c49ebb0777971', 'brand-export-1b0bf82f26d15957e738ad53', 'brand-export-1da4a9af9eed842d7917f627', 'brand-export-54d4ef16e955425d87e5468b']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-3be283acaa87bfdd425cf484', 'brand-export-3d104e91e4c451561f082279']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-f64fdce524294bb316e2d859', 'brand-export-c24f2c7b5e92f029ca08b614', 'brand-export-c58be481a227c4ad4be290bc']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-8a4f05432cd2265a736d5ac9', 'brand-export-b7835897c758041f52636e71', 'brand-export-39ff724890ab4bfaa13191b6']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-0274d10361a43a2bfc6db5f7', 'brand-export-404b1b5dc10b4b7fdd70d227', 'brand-export-d6f4e7d36d825562abf21080']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  for (const id of ['brand-export-71d9ce2c4d9c455df179d754', 'brand-export-c4b236e10f410ff930b3f74b']) {
    defaults[id] = {status:'approved', category:3, kind:'unknown'};
  }
  for (const id of ['brand-export-33a1590c1e20e9ce77543428', 'brand-export-98e94f97985297587f96d0d5', 'brand-export-c1a44825b5f0855a21b6f4bc']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-749499455b020db54fec4560', 'brand-export-dde773b601332d620cb7cd3f', 'brand-export-6eb1fed80f92e69b4b949f57']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-88ae7573ea00f0636fd95ab4'] = {status:'approved', category:0, kind:'unknown'};
  for (const id of ['brand-export-910b875758bb1f5b618ff8b1', 'brand-export-671da596c9b0c94f73a51b1a', 'brand-export-5204174bbe9712b31a585095']) {
    defaults[id] = {status:'approved', category:19, kind:'unknown'};
  }
  for (const id of ['brand-export-d1aa2601140957b86f6f5053', 'brand-export-1b17f261e42b5e34cacf6aa1', 'brand-export-9e9912f0b14a06e7d88ed030']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  for (const id of ['brand-export-cbbda544957a0ef214728a26', 'brand-export-7caa3872d4c3bb7c83d911c0', 'brand-export-a319d55d0c8f817705d7b179', 'brand-export-396b707e89367a687fcb53eb']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-6dbd2d664a69842c17b6d62b', 'brand-export-53e8e6d11c280ddcc6d00931', 'brand-export-292dbec09473424d17a9b30f', 'brand-export-6500ec0609f1d2ce6c180641']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-cda2bdda96351c303d409df0'] = {status:'approved', category:24, kind:'unknown'};
  for (const id of ['brand-export-fb66191e7bd782ec3b45f92c', 'brand-export-e3ca58421a304a9748b3afab', 'brand-export-14309cb9662acfc5a0329462']) {
    defaults[id] = {status:'approved', category:19, kind:'unknown'};
  }
  for (const id of ['brand-export-7298a6beff5dc3a1d66b6398', 'brand-export-8ef66b1824f8adffd11c0d52', 'brand-export-a9b7666944ab87ea86c81fe5']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-47f1b8686f4104f87b975eb9', 'brand-export-7e64e7c803039f88b34d6253']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-6a0e99f2fac736237ccb5332', 'brand-export-86e4545a170834e903cce8f4', 'brand-export-bad82db885e18fe79e6d1215']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-95f8c7fb0b7690f3f6a6834b', 'brand-export-aa11723c4a23095a86e28fc4']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  for (const id of ['brand-export-06846d535b5f22e32135087f', 'brand-export-069f3d7ff3f87ee7172a6b2d', 'brand-export-ffec286acc25141e6e2ce8bd', 'brand-export-216cf562e64ce7791416b2c4', 'brand-export-5399af4f5d12ee2bcad4e8a8', 'brand-export-9c76fb8f67e201999e2d0965']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-46936a9d09313fcfe51cdcc1', 'brand-export-c846f7587f99a943d7f0c28a', 'brand-export-d84f6dc691090654d6d4675b', 'brand-export-375a450ecfe1f32741229bc3']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  for (const id of ['brand-export-1dbd4b70b4e48a4cd908f9a3', 'brand-export-d38c48a36d7150f522dcb752']) {
    defaults[id] = {status:'approved', category:13, kind:'unknown'};
  }
  for (const id of ['brand-export-fb91f2c21753c2b783b600a5', 'brand-export-7069a1b286badfcad93126da', 'brand-export-2e599cb2df674dfd3930a28c']) {
    defaults[id] = {status:'approved', category:8, kind:'unknown'};
  }
  for (const id of ['brand-export-efc32e838476f2a6eaec3dc4', 'brand-export-0e500b19dc3c31d9a677d045', 'brand-export-25996d477f3f78a2eb523f50', 'brand-export-a8c6c012a110d03acb7456e2', 'brand-export-867c6020e604faeea3c77769', 'brand-export-14298af77dafd884010ad42a']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-144aabec352f92a63d529008'] = {status:'approved', category:3, kind:'unknown'};
  defaults['brand-export-ad31c79c7353466231c47817'] = {status:'approved', category:26, kind:'unknown'};
  for (const id of ['brand-export-86660b6b32c8955b2753d610', 'brand-export-235082d7c0c8c921dba8fb9d', 'brand-export-3f70b5415cfb8b56bb1d12ac', 'brand-export-ef32b8bf41099c7a052bc62f', 'brand-export-495694e0a8de20797ed4c4d5', 'brand-export-384d10c1fd30e4d3147b65bc', 'brand-export-7b57ec93f2668026f29a078f', 'brand-export-ad6e6e7ebd2b9d7cff9a2494']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-90ddd56d15790cf95e74e9d2', 'brand-export-a736e02a00ae0c78ce4666c7']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  for (const id of ['brand-export-07768f638fd10f0c8c0c78b8', 'brand-export-15da199c6243d50f2dd78852']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  defaults['brand-export-1a31bebc77a97bea45759f4d'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-828514a6f64adcde53fa8f3e'] = {status:'approved', category:20, kind:'unknown'};
  for (const id of ['brand-export-b14c22495ae6c1d18f36a98b', 'brand-export-f7ebd7fdd0e6db0ddc911d1e']) {
    defaults[id] = {status:'approved', category:3, kind:'unknown'};
  }
  for (const id of ['brand-export-e34a5c648c91d678ad754165', 'brand-export-03e7ba2bd10f568b169ebb3c']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-7741406d78156c5a5b9d4446', 'brand-export-a07e4f1eb78dbf3aaf14c272', 'brand-export-26bdc51f8cede18a69f42361', 'brand-export-5e2a9a21f39fbe5515f21150', 'brand-export-9e8b82db3ae0a52838af22c4', 'brand-export-d62c1c0102c57a64c436f738', 'brand-export-6e0726e2d1c17602486a465a']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-10d10cfa71d9abef85544a13', 'brand-export-5966888aad794cec6776e92d', 'brand-export-1fc674b7cf240cf63a36bccf', 'brand-export-bdda4420f816163ff649d58b']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-70947da4fe280afd6312cb20'] = {status:'approved', category:24, kind:'unknown'};
  for (const id of ['brand-export-76fe5580eb8f7b799a70fc36', 'brand-export-a5fbb9df6a5fa0ec34866ca2', 'brand-export-e4bc675958e52fa633a2aafb', 'brand-export-d0a08f69340a17d47f1c0b58']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-e1c6892e312dd903945fb347', 'brand-export-d118398c7fdbe314d1c4d80d', 'brand-export-cdb1aefb2e72744de6719341', 'brand-export-7b6b6ec6f61805e73b6ff359', 'brand-export-d4da5c049ca7f81f9cc5fd7c']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  for (const id of ['brand-export-44949a0efa44710ce1e178e1', 'brand-export-123b90f084cbc9d5c0d425cf']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-d8ffccf5d7273c2169c00b50'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-1c596ab059bafefb18c67ae5'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-0e71d282c9d20f836301ec84'] = {status:'approved', category:24, kind:'unknown'};
  for (const id of ['brand-export-a8b4eaf00919e93a85f24838', 'brand-export-bc7fedeff98ffccd6d665156', 'brand-export-2076cfe6e9067ec210b260b4', 'brand-export-743d2ca1aa9772ac0a5479ce']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-ae0ed65b48aee538d24af86d', 'brand-export-d4b4c13243cb281818a22fa7', 'brand-export-01e70b17b1164052e3abf8e7', 'brand-export-0239e2c7bda71115d13770bd', 'brand-export-8d877247e140bdc359b491e0', 'brand-export-d55214844164b475f3f78972']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-813271818aa71954660d5cfd', 'brand-export-15ce69da816ef5e86cce8173', 'brand-export-c1128a1e790dac483c3ce295']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  defaults['brand-export-c93f17af9228fb06a936400d'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-594fdc031b13eba40ef4fd73'] = {status:'approved', category:2, kind:'unknown'};
  for (const id of ['brand-export-74521223806cce8dde1d3287', 'brand-export-8a5aa8551074807173634a21', 'brand-export-4b331d671ab6ab47a397f569', 'brand-export-eb4dbc8651a8ad14f9aeaf93', 'brand-export-39ff28558dd4edf71e944823', 'brand-export-a20ce9449835182199df45b9']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-77fcdc6c16e6b83d64c0cb6d', 'brand-export-24bbee4e7a192eb3e2a6e6f2', 'brand-export-8d5f2e0931cb9bab1e31f062', 'brand-export-1396f0ae33c288d973af10d4']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-5b354baf09cf77c87a012ff9', 'brand-export-4ea18458134b1c46227c18a1', 'brand-export-341b9eebdc18f8fa8e43b3cb']) {
    defaults[id] = {status:'approved', category:16, kind:'unknown'};
  }
  for (const id of ['brand-export-aa07e7bb6cb4a022bed8d71d', 'brand-export-afcdcaf5948778a05e5b399e', 'brand-export-0e042b45504132def8697998']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-bcbb46f4bf1928de91e6475c'] = {status:'approved', category:6, kind:'unknown'};
  for (const id of ['brand-export-22746d07880b5c180db66c72', 'brand-export-31bff63bdc5b3cf4d29faadd', 'brand-export-e848ffaf1fe2cc7062cb6be9', 'brand-export-a8c1076cbb9881069cfcd179', 'brand-export-9f87ffa23f20cbce85ecea70', 'brand-export-6d0abbbd5abab4f2e019ef3f']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-40c06fbf233fa6fdeff9692c', 'brand-export-edb81f2cf6f047fb8fadad16', 'brand-export-1607341bebe9609295263a4b', 'brand-export-6247e122c0c87a463f66ab3f', 'brand-export-98b9a79d8eed0c2bb7da212c']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  for (const id of ['brand-export-cbd90216b65a72d6cf60a20e', 'brand-export-b66209a87dbbce83ce29caee', 'brand-export-d846e8b04d7a7752b9517c61']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  defaults['brand-export-e6049343caf5480cc7be5c7b'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-2a8578896879ca8730b1cd04'] = {status:'approved', category:24, kind:'unknown'};
  for (const id of ['brand-export-b401c8008b7a8a9a45b00a92', 'brand-export-42c27b6439f62015367c454a', 'brand-export-6b67365b6324574e8f298a5c']) {
    defaults[id] = {status:'approved', category:8, kind:'unknown'};
  }
  for (const id of ['brand-export-20038668b779ad1853623f35', 'brand-export-43bdedd1b98489a276bde202', 'brand-export-6ddb0f38cdcf725a74d2af4a', 'brand-export-f7fb7ce2bab6f8d64a4eb7dd', 'brand-export-64839b1d821df372fa0b1c1f', 'brand-export-007aa1124f517693545868f4', 'brand-export-9c7347ce5fbc774d8f1c18eb', 'brand-export-6c98dabf4e90ddb2901c366f', 'brand-export-bcbf9a07746900e5ee9d7a92']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-2229b95a6869e6a9c3cedf9d', 'brand-export-33ce198f5d80e7ed5607931c', 'brand-export-2f463e9113d52f576f78bb90']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  defaults['brand-export-57cd93d5521361a55277c387'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-e0cb4f6eec9e8a45d985d8e5'] = {status:'approved', category:12, kind:'unknown'};
  for (const id of ['brand-export-6188e4de2a29ef42cf21ffe4', 'brand-export-556608701667cea88e25db10', 'brand-export-f067ab9ffec1585feddd523d']) {
    defaults[id] = {status:'approved', category:19, kind:'unknown'};
  }
  for (const id of ['brand-export-29427b1fef2e72b8b86ced86', 'brand-export-61c20970b042281ad357cc68', 'brand-export-6b1981b26e9562b2d5d670ad']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  for (const id of ['brand-export-37a3ba64c2f341b1fca5b702', 'brand-export-badd45c2bde12ddd3e389414', 'brand-export-60dd7568084635f7b7be66fd']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-672f3846b2aeb524142d6b10', 'brand-export-c67e31eb175385dce1aaf933']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-bd40b3f73003cb2c61ce1312', 'brand-export-23b63cf7cbd69d54f3b4bf5b']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  defaults['brand-export-d9b5da6c2b97fe6f34260121'] = {status:'approved', category:2, kind:'unknown'};
  for (const id of ['brand-export-5fe3e726319c30df467a1633', 'brand-export-ee0ebf1253e7969144e47b2a', 'brand-export-e2773de4c2117d035dc9b3b8']) {
    defaults[id] = {status:'approved', category:19, kind:'unknown'};
  }
  for (const id of ['brand-export-ac45e628f858c537c60ed064', 'brand-export-d442329821c79f7a42c73387', 'brand-export-2014920b82c7ee1f4524ccbc', 'brand-export-ee38da86e401749061afd0f7', 'brand-export-9d3eaf5fe0a652fa041d121d', 'brand-export-0811db7deb017029e1b91b10', 'brand-export-d03d6b967fb20185575a88d8', 'brand-export-fb35aa480862c5d2d585b636', 'brand-export-9f0e0f22069f7521eac2c8e6']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-31048c46b9f87bc3f7133468', 'brand-export-09de0b148ca9cfe0d7b5fbb5']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  defaults['brand-export-a098f0671d9e739ebf2e1809'] = {status:'approved', category:26, kind:'unknown'};
  for (const id of ['brand-export-32c2b6fdd209a2d92722006a', 'brand-export-cf85cc6870c930df61443bfd', 'brand-export-92fa411d748b2a53fede0996', 'brand-export-8db182495d91940db5f3c529', 'brand-export-e1a5f3b93d8249f2f359774a', 'brand-export-bc45e7296af603f84a64fbcd', 'brand-export-676d8a4375aad107de04025a', 'brand-export-b6041b7e10db67d7f0e232a1']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-e06159d8524f6be5980d1918', 'brand-export-894fa10660afb8a4f19459df']) {
    defaults[id] = {status:'approved', category:8, kind:'unknown'};
  }
  for (const id of ['brand-export-fb5d9e0f1614eb8fcf94e076', 'brand-export-ddef3c8e6f508682249647cd']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-7eb81e704d3bf4b69f4caf8a'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-219f824cd8b0531a49593813'] = {status:'approved', category:24, kind:'unknown'};
  for (const id of ['brand-export-40b280754c7081b3c9b45fb6', 'brand-export-85ba0f52a602731ac62fae01', 'brand-export-2498485cefc0bf9cfc49d648']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  for (const id of ['brand-export-ab0d5730b033a47dc2426bb9', 'brand-export-15e69efa5bef24648790896a', 'brand-export-d3d77d8a77328a0b44dd31c0', 'brand-export-4fc3549d48d0d9b93f604d58', 'brand-export-dfa22193cfd793b8857d0622', 'brand-export-aba080b956b4b3e9e8b56f0b', 'brand-export-cbc677a722a72ff76bf33bcb', 'brand-export-52f9b9b44b20f9f1b5ebd705']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-7adc63daf6628f3ac799dcf7', 'brand-export-5f502fa595ec9112331c4c82', 'brand-export-3f7515b62bbda021c9051f51']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-4398fbb067e08b5922a5aff2', 'brand-export-1a935b11eb1546a0fc158db2']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-9c194b213186658dc4c7d0da', 'brand-export-ce0458629e3426555fb79259', 'brand-export-1ccbd67ce62d24dbb538e7b3', 'brand-export-df9149fbccaf47e47c08b011', 'brand-export-d0a60bd95eef116f7f66d501', 'brand-export-d4c8201c77485b628fd439de', 'brand-export-f7fa19c88b377f5acb8c183a']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-c2b59f6cb4309edc32ee8af8', 'brand-export-bdcd2e15d7bd4dc28eb2b27e', 'brand-export-cfdb70c92d408b875a15a743']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-a71441410a988dcfeb34127d', 'brand-export-d562e8b5f2129df6dfac0a2a']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  defaults['brand-export-eb879ed0f88a505c5f005f1e'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-55a9a5fbe2b136719d46683c'] = {status:'approved', category:10, kind:'unknown'};
  for (const id of ['brand-export-f8d71719744bf581da4efb0b', 'brand-export-9ca475a134e396139368d3b0', 'brand-export-ffafd0a3f3ecc7b13faef23e', 'brand-export-249953870e1e4f6dd6214e07']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-66b185c16bb5ecb08955af85', 'brand-export-9941ea13f01f944611f31fce', 'brand-export-abb133fb7720e51d2629ad60']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-6f78e743b163ff1057171ceb', 'brand-export-b308f9d47d2e112c92117337', 'brand-export-8cdd872da040333318129c3a']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  for (const id of ['brand-export-60a18cf20b6cc3768f153845', 'brand-export-aaa718a31d6689da957598ab', 'brand-export-8da741a931859223657a4114']) {
    defaults[id] = {status:'approved', category:16, kind:'unknown'};
  }
  defaults['brand-export-75afa77c8d098a44dffc6ed8'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-b548283a51c6828f85e307ac'] = {status:'approved', category:4, kind:'unknown'};
  for (const id of ['brand-export-cbaf83c4ba88eb100b378e18', 'brand-export-483df5f8dfa143adfd2c0aa6', 'brand-export-86f9e3e35054f6e6af6f17ad']) {
    defaults[id] = {status:'approved', category:8, kind:'unknown'};
  }
  for (const id of ['brand-export-a28bf142b5131c162f820158', 'brand-export-8d7491e4ba3e05cef0272606', 'brand-export-dec1f2ba21800bc05c1b83c7']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-5d9df67899661b90846a4512', 'brand-export-d0824c54810e9e32a369d273']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-aebb6d4aba7eb13f87fe2bef', 'brand-export-2a7611f88cc754b348c93868', 'brand-export-06aca7e3a5882b6e05f84678']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  defaults['brand-export-e23800eba7ab51b839f8903c'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-f78e63ea941e89ba6a9157d5'] = {status:'approved', category:0, kind:'unknown'};
  for (const id of ['brand-export-324fb289e6d9495a38826981', 'brand-export-13cf641d0f37b94377c49f96', 'brand-export-fdd16c2a7fcf5b8632adcc11', 'brand-export-cda0017f617de24c8b7ae3e4', 'brand-export-2baa1c0e717535bd7a0737b4']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-b5d8f3f5b2f772c89380a572', 'brand-export-535972ed9e45cc0b7e49a750', 'brand-export-138174c326c7b103fade9187', 'brand-export-444753fe2e2806bcfe83a82b']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-4c0cb756629be4788860cb88', 'brand-export-42e14fd4c8f98f510bbc9611', 'brand-export-3b8254e86b0fa70c43130693']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  for (const id of ['brand-export-e2fa7bd93cf180f21842e15e', 'brand-export-411a6f80e8e26b87d212ab7a', 'brand-export-c3bb7ee8ba27df72c417ca84']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-27abb5200f7760115b5e7350'] = {status:'approved', category:17, kind:'unknown'};
  for (const id of ['brand-export-3e58dba4343d8296fc8d266d', 'brand-export-e826d4903d1b915a6e33918b']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-8ca8ace3934c188c2b5aa282', 'brand-export-45a18f95170855bbc578eef3', 'brand-export-1b548f79ac3132dfa495c780', 'brand-export-23c9dbd1fa8897898c6a9303']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  for (const id of ['brand-export-b87224a4c6df0e0ab1bf5684', 'brand-export-eede8a20a110e656a2b4423d', 'brand-export-3756d4bdd78e26f45b170417', 'brand-export-716444a85df90375fbbc627e', 'brand-export-a0ec607ad897b6106d4d4f69']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-4ebb6df782f43672c62dced5', 'brand-export-2d57db2bc982d4de3fa99353']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-a92162161ed79f0a929784ba'] = {status:'approved', category:20, kind:'unknown'};
  for (const id of ['brand-export-38ee71c54a1b31a2b9e72bee', 'brand-export-ee159e658645059051dd7319', 'brand-export-814b4d5f3ce5e3d0123e969d']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-11e30f1b8044c7cb9c49709c', 'brand-export-03fbbfe4c1289fdaaeb9236a', 'brand-export-0c7875a837c477fcb4102531']) {
    defaults[id] = {status:'approved', category:16, kind:'unknown'};
  }
  for (const id of ['brand-export-7ce93121cd45fd9ebb86d7f9', 'brand-export-46588a3b9b9e5f5c9212bb87', 'brand-export-3826df1f6f6a2c684b49cce4', 'brand-export-bae3af44f5fa64ddf617fa47', 'brand-export-9ab1f68fb28e498fb31462cf']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  for (const id of ['brand-export-b23fc432efe8c9446c416a23', 'brand-export-4fad7e035b359678645a631f', 'brand-export-ec67e53277ca33165136dd24']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-8eb32d7701ed06fdb0450199', 'brand-export-0bd3183d0d41c7732c2e7901']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-83728be95edd9f1c436f8627', 'brand-export-1e4d9678a57ff1b9bf5eed19', 'brand-export-4d7cf4cfdf4b76b7fbb4a6e5']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  for (const id of ['brand-export-104f643212f62af86444a7ff', 'brand-export-49ae91c06906162f301dfa38']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  for (const id of ['brand-export-c66fd5cf0345a1f138141397', 'brand-export-4cdbd90007d395aa577bf6cd', 'brand-export-e01bd6ae4a3c2ab6821fb0ae', 'brand-export-5fb1d41b1145c1dc40d9cab2']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-a87bccbc666a86686d34c206', 'brand-export-66771d6899e548f096f2634f', 'brand-export-d941838992fa8e279ddffc9c']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-bf2f6b17f7c612457218d6b9', 'brand-export-367a1c4750f6ce820546a898', 'brand-export-ac40b73131ac1d915ea1fcf8']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-9f74dacbe30f616a022233b7', 'brand-export-88fc3aad7ce91b875dbd38c3', 'brand-export-4640a772b05323b769a62b1e', 'brand-export-ace5515d38afe9b3c234b7e1']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-c2de06fc319ef8047c9d1dd5', 'brand-export-040f52ee8119458c71bd05cc']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-54e6a04c8c3e2ee86414b4fc', 'brand-export-dd176e3e3d45de54426936d7']) {
    defaults[id] = {status:'approved', category:0, kind:'unknown'};
  }
  for (const id of ['brand-export-29700c8431a2e6118b10fa31', 'brand-export-f17ed068f27e0cc4f4c89699', 'brand-export-b43d0adccf951cb60e2d997b']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-c674dcbeca8c1e1cbb015233', 'brand-export-e1d8cce040484e1088082c99']) {
    defaults[id] = {status:'approved', category:16, kind:'unknown'};
  }
  defaults['brand-export-6817ab42b8d5f1b08931e181'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-668679d0eb57758f3fb65306'] = {status:'approved', category:24, kind:'unknown'};
  for (const id of ['brand-export-9dc18e4e91f6f00827c75700', 'brand-export-6109c197e9abd4b1c1bf4ffe', 'brand-export-155c4102dec3cfe092c8235e', 'brand-export-e994e50092e029e6e84aaeb5', 'brand-export-f99ca2510b41931e67ddb692', 'brand-export-a8c206729039078a4cd75cf1']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-66e5a48acd6600e8aa91065a', 'brand-export-1a1f3f9316dea963f98e88cf', 'brand-export-ab8db8cb68a8ffadc73044c8', 'brand-export-584a44d15d64cccb851c806b', 'brand-export-bbc6424a1c5c008baaaa5139', 'brand-export-a10ab8726aec42661a85f560']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  for (const id of ['brand-export-7e2cd8211ce1e7900591a20f', 'brand-export-6516b7ba3c12b4e5e1d0368d', 'brand-export-bcc88a87dfb325e0795e055e']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-ccb9d74bd9225dca2f5ba5f0', 'brand-export-1f44c8b515bb51425772368b']) {
    defaults[id] = {status:'approved', category:0, kind:'unknown'};
  }
  defaults['brand-export-8a3a4835a9b24915a32a06dd'] = {status:'approved', category:20, kind:'unknown'};
  for (const id of ['brand-export-d4340f3a34b7ddf0bf926969', 'brand-export-6f06430925d21d65c99a39e4', 'brand-export-ef73b7119086fd842c8e2c4d', 'brand-export-fa0b483be6ff2395d1656aa7', 'brand-export-c6d41cd4f1f7f2337da49ea3', 'brand-export-eca74ef1bdb9e664f6300622']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-69260f8f4ded45987da31f5e', 'brand-export-0b0a091db41d9c97b2b7e5cc', 'brand-export-d091e1f42418a2940b5981b5']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-fba9ad049ec7e82335501bcf', 'brand-export-4bd50bff6ed94905180a1f81', 'brand-export-6dec2e2056dfa2e70c3fc951']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-f53380b776df4c1741f7ff1b', 'brand-export-24be8d6566cd61ff6c7191d7', 'brand-export-410be0cc269abc4e9b190b4c']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-b5b4cedd369c40c506df8a76', 'brand-export-367e10a38698eb1ea8df5f01']) {
    defaults[id] = {status:'approved', category:23, kind:'unknown'};
  }
  defaults['brand-export-67546df31ce0fc3c6d232dd3'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-b66b2b3f7e4613fcdf0be111'] = {status:'approved', category:6, kind:'unknown'};
  for (const id of ['brand-export-3be871af1dc06f2e23cb92e3', 'brand-export-5dd78f05cf92d5408c790dfa', 'brand-export-37f79203a49950db2b9347e5']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  for (const id of ['brand-export-b3e7746525f1af9ff756f202', 'brand-export-e0ef5975cc079ee6182dd1b4', 'brand-export-bc6bdc49e0b055950ab2e289', 'brand-export-ab17978e33d53b8a84703104', 'brand-export-2a3cf7866e2d3662327d944a']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-bacea56132ec35f08e016480', 'brand-export-d8e3d6b5457e7cb958e3b4ff', 'brand-export-90a2ae252d93655bed576151', 'brand-export-5091f8d032e98802e0aa5715', 'brand-export-ed481f14ed330f59213d38fe']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  for (const id of ['brand-export-3728dce083cbebae8289cb7', 'brand-export-7a5893295e12ea116c8e8f96', 'brand-export-5dbffe4297e175004cad9faa']) {
    defaults[id] = {status:'approved', category:0, kind:'unknown'};
  }
  defaults['brand-export-37c3bb3134372b3e54ad5143'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-10d38484ea43a883af238e3c'] = {status:'approved', category:10, kind:'unknown'};
  for (const id of ['brand-export-345c3f3042e7f0948c56b5a6', 'brand-export-8f56415e439d7bebc36982ef', 'brand-export-bc47194c73d9cdfa308f49e2', 'brand-export-b83f274611f34df6cfb0d68d', 'brand-export-bd8085eeff4e8fa66593646f']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-01002719d07792e75750e4e1', 'brand-export-3ed5e699fae8f5faca37e945', 'brand-export-b7b4ba0ee42b96615b1ee664']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  for (const id of ['brand-export-2161cdda5b56f56073bdd437', 'brand-export-ae863180da081758b7a67e0a']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-fac9735c2899b6a934f1cf34', 'brand-export-6bd4f66997cfb9898f93dde6']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-a1f186f8a1507f2aecb05730', 'brand-export-419020419fc82ce8edb502ca']) {
    defaults[id] = {status:'approved', category:14, kind:'unknown'};
  }
  defaults['brand-export-21977a58455958ac4475ef31'] = {status:'approved', category:0, kind:'unknown'};
  defaults['brand-export-19f32f03a93a4e5352ee6d70'] = {status:'approved', category:24, kind:'unknown'};
  for (const id of ['brand-export-c30705ce7fed7d61cccb2589', 'brand-export-1ad6f18559e4c01fe7a11b8b', 'brand-export-6f2f24876b00f0b701a81ebd', 'brand-export-f174168b2c903890dc82f81f']) {
    defaults[id] = {status:'approved', category:23, kind:'unknown'};
  }
  for (const id of ['brand-export-ba77da8428c097c824c24e34', 'brand-export-950a0274a7407fc645067bca', 'brand-export-c3951ad6a243ab96c89d6436', 'brand-export-065a867ff0e14bf47dd84e8d', 'brand-export-938151a31d34573201e66897', 'brand-export-19174ae0ca2ad762e9742b29']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-aa1216215c60f1b2f4d05a68', 'brand-export-e705b07fa855c5e9743cd0a7', 'brand-export-5a9b28ea9f6027498751f978']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  for (const id of ['brand-export-135b1bf46eb10e50f6b7d2fd', 'brand-export-2f4747670f45fdc6d77d81d6', 'brand-export-b06233f4bf61951026b26e7b']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-bb333f965d84bc9a30b1c508'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-32ba1523d526c9c6eeb6a7ef'] = {status:'approved', category:15, kind:'unknown'};
  for (const id of ['brand-export-b283fce6f20a9c1b953b7d27', 'brand-export-d8924df3fbc3547c5ee259f8', 'brand-export-e05d72ec3b3eadac306c6fa2']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-ed7e5b1fe174078946a842c7', 'brand-export-61ff248b1541138bce7ef87f', 'brand-export-6766b51fab472417e921507b', 'brand-export-88737346a7ee4379a2b66b6f']) {
    defaults[id] = {status:'approved', category:0, kind:'unknown'};
  }
  for (const id of ['brand-export-b5a714749a12e7169c4bd8b1', 'brand-export-81ff994dfc686f0adaa1ce82', 'brand-export-dc8e6372ffa1a490669f5c1f', 'brand-export-db47b356dd3adabc937912c9']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-8e11a06b89ce80fe9f7f4487', 'brand-export-7290140d0917e32a76ae8ad3']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  defaults['brand-export-db088cc1cab4189773a15570'] = {status:'approved', category:28, kind:'unknown'};
  defaults['brand-export-e7a24529cd27edfb20062dfd'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-6a58cb72791ff7328592f8b2'] = {status:'approved', category:10, kind:'unknown'};
  for (const id of ['brand-export-af1bbe689f7ebc83f9ee54a6', 'brand-export-625a5d08762e71e425e31ac3', 'brand-export-5ac0f736ea17fe929b533e50', 'brand-export-637d2b4bb4a42a5c46e78f97', 'brand-export-b4ecef00bec4bf9f7c9ad1a4', 'brand-export-0644c4e8e36ccb6eed8c4c8f', 'brand-export-178d076914a69e4bf4a1a980']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-77de92acd18ffe9f1ce04d99', 'brand-export-44eecbb9fee26853ac9b3742', 'brand-export-659de0434dcdc7a5e2109dad']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-ddc075dc43250e0a7135364c', 'brand-export-5a5e1596f9d2eceb18360e8b', 'brand-export-1892b1312867d50733977f6e']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  defaults['brand-export-9f4e593f099875ab84b2a5e1'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-a558668bd964ac81da26f243'] = {status:'approved', category:23, kind:'unknown'};
  defaults['brand-export-26f2f3378420250736df6de5'] = {status:'approved', category:20, kind:'unknown'};
  for (const id of ['brand-export-ac4facf024bfa8f7d4118689', 'brand-export-bb3462d46994d4f8108b90a6', 'brand-export-182cd629bf58f16f4ceba3bf', 'brand-export-797193a5faa389fab9dd7907', 'brand-export-02dbda01842cfd9a12cfebf6', 'brand-export-2334e73495f44d0ce97c0385', 'brand-export-b1d5dc29d525a2eb7b5020bd', 'brand-export-70476b53eb199125fbdd4dbf']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-364cfa9219a7f123c07c1a07', 'brand-export-07f47342de71b42d64c7d026', 'brand-export-49e286390df345a4e56dfc46', 'brand-export-799cbd4c65262e546f13f986', 'brand-export-6f5b65e511fd98d69af77ae5']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-870f0657d9267e776cc2bd85', 'brand-export-e0a09072ba02c2bd351fb1d9', 'brand-export-38b477fbd585d0d60463b0dd', 'brand-export-615945b0bc6a9e90af10f5a2', 'brand-export-063434e1c569058d68a9aaea']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-babae428acfe9d8215024a17', 'brand-export-85d0a8c8d2cb1bbf683674f7', 'brand-export-276858d06c54310911ebd548']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-b8bcc5265c72fddb2228172a', 'brand-export-81dbb8f2b2306387122e65fc']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-0d4b0b5d4dd814ab794c950a', 'brand-export-3c4ea93c0ed01a9dce572a9d', 'brand-export-5641e3ffde99c323600f1697', 'brand-export-688c94b3f395043a011a3530', 'brand-export-31bcb01499f0f0dbdd2f213c', 'brand-export-2062301ef6f3bf394cce1508']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-120a5ea1241be84f9e981132', 'brand-export-cfc49dfe89372c87cfd47692', 'brand-export-6014a1715cbb53f8f7f20891', 'brand-export-e0a9b39c1f90f89c1e2e97d3', 'brand-export-0c98b67fecdd445d85f6d5bc']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-b8dfdcc5382112bf6d91f10f', 'brand-export-25779eae77bee32dea3eef03', 'brand-export-2e628ac4c58217cc7108057e', 'brand-export-43f462277ffd165147c773ff', 'brand-export-35995c60fba83e578c51749f']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-f905c2837605e8f4f0d5cc26', 'brand-export-5b623397a03205af68bca215', 'brand-export-d12334c88e62c88aac9c5b60']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  defaults['brand-export-a6baa9353a955046d7ec464c'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-3a33a41c37ca218f4558b24d'] = {status:'approved', category:26, kind:'unknown'};
  for (const id of ['brand-export-11bd30ae725d1a788e37e7af', 'brand-export-f1be307beb01950c29af6e53', 'brand-export-22a0be8f5204e75ed9ce1271', 'brand-export-a60d3aea43702da01422cff0']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-84a0c067cd6da83d8bd8b493', 'brand-export-49e3179c4e28124b70336992', 'brand-export-3c93cb03b5ffac9028f6483a', 'brand-export-a4f4bfa58d992bc98e237a23']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-23d17e6e8870d62699faa958', 'brand-export-1758fc134f43351978848874', 'brand-export-1d5119c297ca6655d90b6144']) {
    defaults[id] = {status:'approved', category:23, kind:'unknown'};
  }
  defaults['brand-export-3396466ebd63e74701cb4aaa'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-46bcec42e731bf793f46c6ce'] = {status:'approved', category:17, kind:'unknown'};
  defaults['brand-export-9903005ac65198d5042999dd'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-08cc5c3d55df6b984f71315e'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-3a04b8c87ba105c8893501c9'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-3d4617f7b95833c28f9a6d39'] = {status:'approved', category:19, kind:'unknown'};
  for (const id of ['brand-export-15d7ae27c8ba3c8a34f068df', 'brand-export-2c34a68628e169cf9824c233', 'brand-export-266d5f4a72147c6e683653e8', 'brand-export-c4ab9bcd437842fcd2b699f8', 'brand-export-4235ec438fe5bd62d407c867']) {
    defaults[id] = {status:'approved', category:14, kind:'unknown'};
  }
  for (const id of ['brand-export-52ed2141a9b1a3836713168c', 'brand-export-0229014c8be85d8b3eab9b12', 'brand-export-4fe17fc900310576f777d6e8', 'brand-export-861fec70acd2ff1dfa30964f']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-91e7ac98294a5c580b683167', 'brand-export-b51c9517bec73b6631f5fdb5', 'brand-export-2df3d1bfce9d2e66a6613c2d', 'brand-export-bf622739b7ac049d20d3d507', 'brand-export-c8405597d9cc2fb59d78a210']) {
    defaults[id] = {status:'approved', category:23, kind:'unknown'};
  }
  for (const id of ['brand-export-9232892a36a498c8f00199e9', 'brand-export-a86c6a1aece6f3817776ee57', 'brand-export-b17177bd6f8642c2d14703d4']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-b816d599ed03ed7308066a91', 'brand-export-b7e6006aa0eab50b1d9467ed', 'brand-export-b1ef3f180faab26d09e08b39', 'brand-export-ee310b0a0ad554ee6acd8371']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-6be09a5e390f4f2396756fc8'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-cc09dedf951ae34fb6c350ca'] = {status:'approved', category:24, kind:'unknown'};
  for (const id of ['brand-export-250d6d63e678952cb8926cf7', 'brand-export-c2f4ed94f3fd31c08d372d7f', 'brand-export-86ded057f4eab0f37cd1257b', 'brand-export-0dd71cffa2197c6da00a0f90', 'brand-export-1f419a1b8310c010e9cdaea3', 'brand-export-7214a50f9609c67e2b7532d0']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-991d6105f7b9e962b064e6fa', 'brand-export-4c59a1e6e7ce0a91b5045aaa', 'brand-export-1726f3ac53abb4ccadf02a8a', 'brand-export-a531ff80ead7afcd3b876a65']) {
    defaults[id] = {status:'approved', category:16, kind:'unknown'};
  }
  for (const id of ['brand-export-97ce66dfcc1aed052093f105', 'brand-export-9258f2d5c3b09f66ce0a488a', 'brand-export-7f2349450565014f619c23a7']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-b27862bdabd70036fdc3770c', 'brand-export-4bc43a8a196f453ed9871224', 'brand-export-635dd699d6d5ad9cd7e4e4a7']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-28bedbf106acfb9ab6ce31ec', 'brand-export-2eff7b6ee10b8d7484d0eb01']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-259e533d2b369edfc010d864', 'brand-export-b5c63bdd454f03d61b9a1027', 'brand-export-cbdd16349754728c790d82b9']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  for (const id of ['brand-export-64de6f184a3893ad008c2871', 'brand-export-5a59ed045da84d3e82a8f6b7', 'brand-export-db98ad20c55eebd1c6a89272']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-bd53d2cc68c34dee69ec8ddd', 'brand-export-2f426d7aa149e30283fad874', 'brand-export-06c3323dd08ce583e2a3f597', 'brand-export-fa3518c794d8d5f65f3db221']) {
    defaults[id] = {status:'approved', category:28, kind:'unknown'};
  }
  for (const id of ['brand-export-41da67c54ccd4f4ded5622a0', 'brand-export-41d18c167c9999a32232eb35']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  defaults['brand-export-2d93c497c2a8d6d7c1fcf3f5'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-c1bd5bb91f0a0c6380c9593f'] = {status:'approved', category:2, kind:'unknown'};
  for (const id of ['brand-export-f3aaee342d3b6a0a42562a19', 'brand-export-bb0c31739304a1ec3a32bc43', 'brand-export-1aae8d1d6a90809ae3dedc97', 'brand-export-77ebc02cdd5ee28f455b2b77']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-3fa1fb5b59c7a6f5f3d9f6d9', 'brand-export-9aad6097d08ee8798ef02865']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-b62567fc27782b3425ab4d22', 'brand-export-78b5e391506ece37ee9e04c0']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-f29605cc03b87dfc5f6f0227', 'brand-export-ab14df7062600296afd64203', 'brand-export-ce005a42890a17805218a75c']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  defaults['brand-export-231f807445e462e5eaf93c21'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-31ea58f4d9b40cdbf05842b2'] = {status:'approved', category:4, kind:'unknown'};
  for (const id of ['brand-export-b1c25b28722cf46124b64639', 'brand-export-d6483e4c4bfed6f399c835c4', 'brand-export-249155bc08aa50e9b1693b92', 'brand-export-efac402ff5887a38c154e17f', 'brand-export-aa2c54171f7b94dc774207ab', 'brand-export-15b5dbd91f5943baa95b953c']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-33e02485f2691c2a7948b76d', 'brand-export-8fa279deb48489196bff29f5', 'brand-export-1f8f3b7bd7ec2a0313faf9f3', 'brand-export-c12e0eb4c6c5e27c51b764a2']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  for (const id of ['brand-export-a8f63cba1ba7e899b6d79700', 'brand-export-31dd6deb8f4d6e23488bea5b', 'brand-export-99e9afb6ab8f1fcc521d0411']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-567768fa260ad537f1c67487', 'brand-export-93e3a1a0685d12b07065c17e']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  for (const id of ['brand-export-41f1d02fb48bc9a208f6c7aa', 'brand-export-0331ec07fb3d237d7734f367']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-75dc6f935ee57ecab360e956'] = {status:'approved', category:28, kind:'unknown'};
  defaults['brand-export-d72ce71d8a4637de9c22829d'] = {status:'approved', category:26, kind:'unknown'};
  for (const id of ['brand-export-02f090b7d009f2f583cd147f', 'brand-export-e77fc60cb7f1d2a49dab9511']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-84f5ddb01129cb3411efd04a', 'brand-export-11b17e5b0585c657402627d5', 'brand-export-acb9c7b8189dbec099db8664', 'brand-export-ef3e5accc5fa6c0be672fff9', 'brand-export-7ba17d5b2bfd0399a2cb05c6', 'brand-export-c22a407cc269a5cb67f451ba', 'brand-export-db520cd80d081c1e08dbb7dd', 'brand-export-2d39c4687ae10b10ce59bbda', 'brand-export-3a5eaaffad44c2473ee23bf7', 'brand-export-216cb4be84183334194167b2']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-1c9c5a371c0488749891fc00', 'brand-export-29d739f0ac65fe86c20baac1', 'brand-export-807a16b02deca21e2a2fe346', 'brand-export-a96e3cc429585f29e4d6f563']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-02cfad3def359d005aca177e'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-38bb254173c9b02445967338'] = {status:'approved', category:0, kind:'unknown'};
  defaults['brand-export-26aebe720696fdb5cfe31bfa'] = {status:'approved', category:20, kind:'unknown'};
  for (const id of ['brand-export-98dcf811a7b115efcb8d27f8', 'brand-export-46467e28803cab5b6cafc2d0', 'brand-export-6b7041688711a262b2735f56']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  for (const id of ['brand-export-7a82f6626179279c105b3171', 'brand-export-e82f5761911d978aeb534c5d', 'brand-export-99515828156b4a88af760907']) {
    defaults[id] = {status:'approved', category:8, kind:'unknown'};
  }
  for (const id of ['brand-export-0c27f54c2de543d514438a32', 'brand-export-7b9bbb8bb9457e2b29057010']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  for (const id of ['brand-export-7d5526ecd54352d832582a1b', 'brand-export-39497f219d94690162ca29cc', 'brand-export-279b5e0e2ee6f7a08e4e1096']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-24630b9cb1df6cb663d29990', 'brand-export-ab402eab47dc44dd89b01f9a', 'brand-export-3a6bb311558fb9ab8ad72e05']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-3b4b3f07dc75652235fcf63c', 'brand-export-85a950b72e48f506e9d65c59']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  defaults['brand-export-f8f1d119b86983e3f0cb6401'] = {status:'approved', category:2, kind:'unknown'};
  for (const id of ['brand-export-e19ba62b5c539be52d0c9547', 'brand-export-b7c857cb3e7cea1a88f7434b', 'brand-export-0cba9a0b3e8299b620cb39a2']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-e878dac8d98f4033884f093b', 'brand-export-1dd54427a6377e0e0df55398', 'brand-export-7f240db8ecde53049b85ec30', 'brand-export-ff5c3cc83da40b4210b2945c']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  for (const id of ['brand-export-eff5cdc72eda649dd9bd762a', 'brand-export-a7fee5a3468d50d187a16711', 'brand-export-ac99d5ce347a0cd39f29d0d1', 'brand-export-5f5ca0e3f5b6b4eb3c318254', 'brand-export-115242568c99290c9426ebda']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-3b860c3634552c9dbbef1707'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-df4728e13bc65463f6c5a838'] = {status:'approved', category:28, kind:'unknown'};
  defaults['brand-export-7aa235309273326fbdeb9d9b'] = {status:'approved', category:26, kind:'unknown'};
  for (const id of ['brand-export-f0779e24877fcd9d75ca70bd', 'brand-export-05ff41444501e95f32b8282c', 'brand-export-ecd57a245476d47be35cc10b', 'brand-export-af2bde2caa777dcea9041791', 'brand-export-dd364a7b4cba024273fbc558', 'brand-export-e568f7989bea055beadec4c7', 'brand-export-d7fcdac8fe533b72908829df', 'brand-export-bc4794069ce3207d99c93c16']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-321bd135cf3e7c2402ab2df6', 'brand-export-fb6c37538d6bd5795ff058e1', 'brand-export-f531f8b8b6e83455ec376710', 'brand-export-7385c45891e69d305ff4da29', 'brand-export-2bf89e69f2783eac59e99000']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-31312d34472ed64921e7e167', 'brand-export-27b7c2e08823dbb9940700b9', 'brand-export-8686baa05e51e8ca06e3ea1f']) {
    defaults[id] = {status:'approved', category:23, kind:'unknown'};
  }
  defaults['brand-export-e53df161b5c2f9b2e0e9d44f'] = {status:'approved', category:2, kind:'unknown'};
  defaults['brand-export-68cd7a45e34bf895e50d12e2'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-d333bac662a38889ba77d28d'] = {status:'approved', category:15, kind:'unknown'};
  for (const id of ['brand-export-422c134d7aaaa43829113627', 'brand-export-3306e3340529684a8b353603', 'brand-export-6d6b3081f8fef3f44a0ee36d', 'brand-export-affd1e43159b36c090992490', 'brand-export-8ea08884be1872dad2e1b14d', 'brand-export-3fef375829479dca137885ef', 'brand-export-61e515d3cfaa2679829735f1', 'brand-export-39e7f401ec69bdd52ceca062', 'brand-export-15b5c0352b54791ada553a64']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-e93cef2cf38d4a0d81f701e1', 'brand-export-724f102bf474afa55698e40e', 'brand-export-61ab2fb446215a97784ff3b4', 'brand-export-3f1302dfdb3622016bfc20cb', 'brand-export-d00ac7aa1bf344459653609c']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-d182a173baf85903f3519bba', 'brand-export-5a3b85a3ff78ed0be0664068', 'brand-export-8a27244cf2aa5f6e3063ed19', 'brand-export-f8d857d2bcc87626176fa851']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  for (const id of ['brand-export-963bb2c227fc3b14e2d09dc5', 'brand-export-1a31d4dbfabe08002be46f80', 'brand-export-0b68b7479c1157ca786c3dda']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-e14591dccd34e10891617830'] = {status:'approved', category:2, kind:'unknown'};
  for (const id of ['brand-export-d4b6ee56906a24f9d55b6e1d', 'brand-export-f06879bdeacd228d2cde071e', 'brand-export-26c99902f326f79d32c8d18e', 'brand-export-d01b1f0f1f47db4a695ad1d1', 'brand-export-86bc5b8059649e7edcc78e9d', 'brand-export-82aec65b6b3149781e8bd637', 'brand-export-3f8ee13fead081219bee45d8', 'brand-export-ef553e1e34eb590a7b42b48e']) {
    defaults[id] = {status:'approved', category:3, kind:'unknown'};
  }
  for (const id of ['brand-export-cb05b325399e74ad00851018', 'brand-export-f855c04abe1479d7e8dcb92a', 'brand-export-7f682c23c056d9781c637264', 'brand-export-57c7e09ae0e29b2ab18d727f', 'brand-export-e1556ef904f25631d9194676', 'brand-export-9b4dd3b98aa393f27795a88c', 'brand-export-cb167f2e701462d6abd59b33']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  for (const id of ['brand-export-d23c505c7d3434e2f720aa9f', 'brand-export-d0bfed37debcca43004763f4', 'brand-export-ce83c48447153c6b53ac3207']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-5ed919d450945ea50f75adb6', 'brand-export-cacbee12dd14387becfa5a19', 'brand-export-50b3294c7faec717c2b55918']) {
    defaults[id] = {status:'approved', category:26, kind:'unknown'};
  }
  for (const id of ['brand-export-db3808ca067620644caccbed', 'brand-export-e956573c5706110792b93d4f']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  defaults['brand-export-855aac988a59900c1db0e460'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-2ec80febe9062d25f664194c'] = {status:'approved', category:4, kind:'unknown'};
  for (const id of ['brand-export-a6b3942049a61ac253eed819', 'brand-export-2e7d9c9416ce0364d66cbaa1', 'brand-export-c965593e30491ba0f058733c', 'brand-export-20dfcc1419c84bba5422220a']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-ccce8dcc2a589251b687fcb1', 'brand-export-c59e9ad9f1ff7932429a962f', 'brand-export-e6bd6ffad04478c9561c26a1']) {
    defaults[id] = {status:'approved', category:19, kind:'unknown'};
  }
  for (const id of ['brand-export-a546b137c09ab8a9ec805cb8', 'brand-export-b94ed47ac22b082506ba1e9f', 'brand-export-75426f637e0159b27fed55b6']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-0ad8922d585f26d6980ee803', 'brand-export-fd433447948d53e9439b1d41', 'brand-export-c4faf677266dcb6d13a64855']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  defaults['brand-export-3e6cf2ffe2762d4933d00da1'] = {status:'approved', category:15, kind:'unknown'};
  defaults['brand-export-e00bff904a4482123af90f55'] = {status:'approved', category:26, kind:'unknown'};
  for (const id of ['brand-export-005e1549d66ec383049f0652', 'brand-export-dd600e071c9e13636b0c425b']) {
    defaults[id] = {status:'approved', category:3, kind:'unknown'};
  }
  for (const id of ['brand-export-a421385285b7c5ecf6a47d0c', 'brand-export-0d73ae2ea10c321f6caab34b', 'brand-export-92c836bce5ec568270380d80', 'brand-export-9e43ad218ec6261034c0c8f7']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-8ad566e0898be8bc6dd11516', 'brand-export-5b0fad8347f4af402e9e3546', 'brand-export-ae2e6fed654f3c8c8a05400b']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-d219e4cd64789959a7f93e08', 'brand-export-c16c4a0a58b55f6fa4b13af6', 'brand-export-3dcf7b79da265065e3df1c51']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  for (const id of ['brand-export-78a7f56bb7607f139adb47a2', 'brand-export-417447c9701fafffdf60493e']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-0bc786760e7e367be9662c3d', 'brand-export-ba01fb8445c2f8d533b4dfaf']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-75fa03c69846984ed3a86092'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-80293fd98e37c1ad4e4a9db9'] = {status:'approved', category:26, kind:'unknown'};
  defaults['brand-export-8f1444be3b17efece10f75fa'] = {status:'approved', category:8, kind:'unknown'};
  for (const id of ['brand-export-f91b9f0e5d3af1a6a2466143', 'brand-export-4fcbea72be3a0e375db10a0c', 'brand-export-8c2ce7a9394c929a57037297']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-7e52779054cd89f7f2585881'] = {status:'approved', category:12, kind:'unknown'};
  for (const id of ['brand-export-34b6ed91977df03ee5e5dcf6', 'brand-export-49ef5c785b23c709adf7912e', 'brand-export-f8bc1eb9f658f9e6deb779fd', 'brand-export-b9ae7ea7b575808eaf81a561']) {
    defaults[id] = {status:'approved', category:3, kind:'unknown'};
  }
  for (const id of ['brand-export-699c4311d0b5f2a047a6a322', 'brand-export-2da035aab13ee0cbe910a359']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  defaults['brand-export-b6e7544335147c84399a2e3d'] = {status:'approved', category:20, kind:'unknown'};
  defaults['brand-export-6bbd94b4688824d7a85aac0a'] = {status:'approved', category:4, kind:'unknown'};
  for (const id of ['brand-export-f8c6e2d2d2a4f64d5250173e', 'brand-export-d38c79f646954c9b698a2444']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-7891aa51a2922135ad4f0534', 'brand-export-c954bd28f44d29abda8bcb3f']) {
    defaults[id] = {status:'approved', category:17, kind:'unknown'};
  }
  for (const id of ['brand-export-46ad9a10f8872881f98042f7', 'brand-export-8da3dc19bb3aee9972785b7c']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-4fbfd5fe2593cea3288e6a8d', 'brand-export-ea210e6c575bf1ba416b4df9']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  for (const id of ['brand-export-3c6f2dc99b3152879a164115', 'brand-export-cccf2a27acfb7197d3ec9d5b', 'brand-export-de49e739c1a476b37d192bdf']) {
    defaults[id] = {status:'approved', category:3, kind:'unknown'};
  }
  defaults['brand-export-1458c41983f5535647691ee8'] = {status:'approved', category:4, kind:'unknown'};
  defaults['brand-export-9244009aba3c4bcbb9d14bd1'] = {status:'approved', category:10, kind:'unknown'};
  for (const id of ['brand-export-3f2db7b6b66fdaeaed1d8040', 'brand-export-3a675e26fe3acecfc496777d', 'brand-export-dcf499c850d088426723f390', 'brand-export-16926a9c898603cf31a02797', 'brand-export-b0687d89fe3b34c1443b9087']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-d7df4daed15104df0176594f', 'brand-export-e77ad5f99238e355d4422846']) {
    defaults[id] = {status:'approved', category:24, kind:'unknown'};
  }
  for (const id of ['brand-export-d487660c3bdfd0533e7e6064', 'brand-export-015d45f3774fc9ea04d2e22e', 'brand-export-d4f1f5bdd0cec6bf5e8d271c']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-f7c77d434dbbaa816f92cd38', 'brand-export-9048c34e1e3bd7bec0af3dd2', 'brand-export-f132596dca3879414be0de6c', 'brand-export-bec07955200b1bfaa177fe76', 'brand-export-3e2ed066817d078ce86509f6']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-dbdff13bbb7caa1228722076', 'brand-export-e835c9fdf6de39557170011a', 'brand-export-17e3443d22b4fce2482eb54e']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-8174559b3ededab8c7f4adab', 'brand-export-f1a3c27b0546170f55cd571f', 'brand-export-c802677d1e38c21ae2aefa92', 'brand-export-9634b31ca8e6fb6a4f546f0a', 'brand-export-547012e6d561a2ce6efad65e']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-265a805df52af1a75b3251f8'] = {status:'approved', category:10, kind:'unknown'};
  for (const id of ['brand-export-1217c7ebaead96e818d6a926', 'brand-export-647e56bca44138bd0e637986']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-3f18007e0c9ccfefd009c9db', 'brand-export-017514ede1c602f75e8b2045', 'brand-export-d14e3ebae48dbefb050a03ca']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-54026147d5eae3b684d8d3b6', 'brand-export-f816f395f22ba734760bb188']) {
    defaults[id] = {status:'approved', category:3, kind:'unknown'};
  }
  for (const id of ['brand-export-6d20cc761cf820e75cfc0ba1', 'brand-export-f0529275e52b9ceb97dc3961', 'brand-export-e80be154896b85d195da924d', 'brand-export-d65e228185e837ad7ea6c443']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-ccbd4f41530aaf3188dfc14a', 'brand-export-f2e6db2498b92b3b398e05db']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  for (const id of ['brand-export-3713bd3d4f949009636716d0', 'brand-export-09e51adcb6ce4ebace1663a5']) {
    defaults[id] = {status:'approved', category:27, kind:'unknown'};
  }
  defaults['brand-export-f25f3eaf5196f2c4f39304b0'] = {status:'approved', category:16, kind:'unknown'};
  defaults['brand-export-11fd2afafacb4a0ff9595222'] = {status:'approved', category:20, kind:'unknown'};
  for (const id of ['brand-export-698819909853e9b118f0fe7c', 'brand-export-ad86acd1e897d08a2ec96a93', 'brand-export-d885b6a501a3c953bc500398']) {
    defaults[id] = {status:'approved', category:27, kind:'unknown'};
  }
  for (const id of ['brand-export-8b93ec2d31b70b8537f9383e', 'brand-export-0d360b1fe0f423691fb4dbf1', 'brand-export-09f6a1f7501840e15c471d94']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  defaults['brand-export-efefe015a96eba3a9ecdf577'] = {status:'approved', category:26, kind:'unknown'};
  for (const id of ['brand-export-c5e99fb4c280efab0c9071eb', 'brand-export-88deaa0fa43f83cc6e8f938a', 'brand-export-b19406ea0251ba13a4df8c81', 'brand-export-3528ee499f38673a82c17752']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-e6e93b024456e1925a256538', 'brand-export-dca8488616fa5fd6203cc362', 'brand-export-0b9d85f404333b9ae0656726']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-54c3fff45b1ca0b8a2273d76', 'brand-export-30156e031f14a3eb0724f964', 'brand-export-cac8d132144f22c2d9a746f5']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  defaults['brand-export-f3868b047c49580576ca29ee'] = {status:'approved', category:2, kind:'unknown'};
  for (const id of ['brand-export-cc757e4bffa45dced15be26e', 'brand-export-16652e66f40462b5196a5d1f']) {
    defaults[id] = {status:'approved', category:19, kind:'unknown'};
  }
  defaults['brand-export-d4e25aa3b77e9d0603b6e169'] = {status:'approved', category:19, kind:'unknown'};
  for (const id of ['brand-export-8aa2c5188275641621b0cf49', 'brand-export-ab9d4b932d19bd88f89ddc15', 'brand-export-f72a45f3a9db0505c1702dc9']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-e62867df3053234f0bf1bfac', 'brand-export-aa01daccd67ce6e05df4362b', 'brand-export-9aeca15c25a03e8cf6a6143c', 'brand-export-0beaeaaf0816eb00120bfa8d']) {
    defaults[id] = {status:'approved', category:12, kind:'unknown'};
  }
  for (const id of ['brand-export-3122000a5cde5c9333f5c406', 'brand-export-f2501b4db89bc7cc34c9b8e3', 'brand-export-3ac5b5c7f010e94adc7ce0ad']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-e8233bf6b03c68521eeb0494', 'brand-export-33250f1dda5ea253ed8b0389', 'brand-export-33c33d4357e5635eafe17a13']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  for (const id of ['brand-export-8d03216cc13cb011c84fbfb4', 'brand-export-b21ff4ac3788368e3a6f74ca']) {
    defaults[id] = {status:'approved', category:19, kind:'unknown'};
  }
  for (const id of ['brand-export-3994dc34f65f8c6a5378682a', 'brand-export-e269bdae64b9ee825c397ae3', 'brand-export-891330ac832792d87b533d0c']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-d60f37130f8d55682099fd30', 'brand-export-73788a73d6b00388dce862fa', 'brand-export-8869040a529d504aa0ca0cb5', 'brand-export-154381eeb0bfcd6be73b9b7b', 'brand-export-eeb43ed44dcd79785c74bbf6']) {
    defaults[id] = {status:'approved', category:15, kind:'unknown'};
  }
  defaults['brand-export-b8c4d10b4080af95658e3311'] = {status:'approved', category:19, kind:'unknown'};
  for (const id of ['brand-export-f7007c63086f686f9f4953b4', 'brand-export-0b45b8d7bcd6d2c8ee31fa73', 'brand-export-156259d86a759b0ce147685d', 'brand-export-baa1b1cb909c6ada67c9358b', 'brand-export-4d9022a54a83cd226303f4f5', 'brand-export-5dfbf0276d7850cd1acb0928', 'brand-export-dced8b79523cfb5dfcedae06']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-1776f9b6599d6524be8c005c', 'brand-export-447a4fba9c87110044698a40', 'brand-export-87cb6efba62f3440dc9d48c1', 'brand-export-e132dda9cadd6519bad1874b', 'brand-export-3e498830dbb3692fa063ec7b']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  for (const id of ['brand-export-869ec1ab6129536a00d0c958', 'brand-export-d53533929c4c1db106d8afd9']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  defaults['brand-export-46872433223d4662ac550688'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-69bb1d6a1599859053b4c649'] = {status:'approved', category:24, kind:'unknown'};
  defaults['brand-export-6a65cd8574a818c98529678f'] = {status:'approved', category:0, kind:'unknown'};
  for (const id of ['brand-export-dcae841de6681c799e4e3667', 'brand-export-2701f3c137b9a90600713305']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-8047761426b80172e873dc23', 'brand-export-0d80da584e0070da030923c8']) {
    defaults[id] = {status:'approved', category:13, kind:'unknown'};
  }
  for (const id of ['brand-export-2dca244e5f71d229f18032c6', 'brand-export-7fe7013381fe7d037813a7e2']) {
    defaults[id] = {status:'approved', category:20, kind:'unknown'};
  }
  defaults['brand-export-b7e649556e2b8ff484f5cb8d'] = {status:'approved', category:10, kind:'unknown'};
  defaults['brand-export-2706d1dba58ea5bef85a511b'] = {status:'approved', category:23, kind:'unknown'};
  for (const id of ['brand-export-b23fb2b6f89923e4c35b3901', 'brand-export-d31a7b60d34817f948bf9e8c', 'brand-export-1fde4fe014df61b440408849', 'brand-export-ef70d6244ad80a237fd2751e']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  for (const id of ['brand-export-15b187e02c8157b11f6e6ec3', 'brand-export-9b71f8be803f572e5256795b']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  for (const id of ['brand-export-a2006492507282b99c994428', 'brand-export-c6a3fd76b38a75cbfa55d37b']) {
    defaults[id] = {status:'approved', category:27, kind:'unknown'};
  }
  // The missing spots are different executions, not duplicate files.
  for (const id of ['brand-export-f6c928a7ccb27959a2815ec1', 'brand-export-4960b32f26e857c86ee3de57', 'brand-export-1a0fcedca529f971871cc201']) {
    defaults[id] = {status:'approved', category:16, kind:'unknown'};
  }
  for (const id of ['brand-export-25d6c104e9505ec252737614', 'brand-export-7b676057ce27c2d3917fdb9f', 'brand-export-eeddd14375e34fbfa34adb8b']) {
    defaults[id] = {status:'approved', category:10, kind:'unknown'};
  }
  // Three different hairstyles are drawn from Lisbon flight routes.
  for (const id of ['brand-export-29cc6e9fc32d55046efb4d64', 'brand-export-f2b8ec39b5489f7f89db9dba', 'brand-export-7331c06ec8cf6a70e4742389']) {
    defaults[id] = {status:'approved', category:2, kind:'unknown'};
  }
  // The water-gun executions use different scenes to connect threats with Amnesty's candle symbol.
  for (const id of ['brand-export-dd9b8b400243612c10765c0e', 'brand-export-96c804dfbe2f51bd94b27e8d', 'brand-export-68b0ee1d7fce012054bd07fe', 'brand-export-0e128fc83c4c50ef4b9d1e6b', 'brand-export-d62146567c68091f47308021']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Distinct Akatu environmental and ALERJ anti-smoking executions: negative consequences made visible.
  for (const id of ['brand-export-145c7ddf836165365b7f2532', 'brand-export-4c5fcc89cd3544cf59b490bf', 'brand-export-b07570304001222ca44ccae7', 'brand-export-e0edddfab492a8c30dece5d0', 'brand-export-f0804aa5a8254c7898c7278d', 'brand-export-dabc7d5fb407c94d355d8020']) {
    defaults[id] = {status:'approved', category:6, kind:'unknown'};
  }
  // Four distinct executions of the Ads of the World archive-as-warehouse campaign.
  for (const id of ['brand-export-36c5f53bf5c23f8f1bf748a8', 'brand-export-7a312fa12c0c94f079807d87', 'brand-export-13d043b4e5aa64e216349ea7', 'brand-export-0b97b164b9fd6294c539a390']) {
    defaults[id] = {status:'approved', category:4, kind:'unknown'};
  }
  // Visually verified same-crop imports: keep the larger linked version. Local decisions override these defaults.
  Object.assign(defaults, {
    'brand-export-d8b0beaff7d66dee39efbec7': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-444b468676adb3be8f57522c': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-14817cabdcbb9ff226f653ef': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-5cd3e8cfe3f9bcedc8d7f007': {status:'duplicate', category:12, kind:'unknown'},
    'brand-export-0a470690d5211843eeea7e55': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-0195d207b31bdf8f4adc750b': {status:'duplicate', category:20, kind:'unknown'},
    'brand-export-ab48f3e62f189700091a37ef': {status:'duplicate', category:12, kind:'unknown'},
    'brand-export-6edc306795ca2f19c37b1848': {status:'duplicate', category:12, kind:'unknown'},
    'brand-export-0e1890789f67eb4a2ddd8843': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-608bc70fdcd1d8919b0a2544': {status:'duplicate', category:15, kind:'unknown'},
    'brand-export-1ce78a45c0d4877631626555': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-0b153da33afdbba88680f80e': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-2fd8be64ad3c76d394a76e2f': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-bfc72611794884a91ad80497': {status:'duplicate', category:15, kind:'unknown'},
    'brand-export-2f284a808967b55f27f6f3e7': {status:'duplicate', category:15, kind:'unknown'},
    'brand-export-6d26cd80514bda41af7bf6ee': {status:'duplicate', category:15, kind:'unknown'},
    'brand-export-47f5e13cf144142fb186a2ae': {status:'duplicate', category:2, kind:'unknown'},
    'brand-export-c5d12602f06cd93af1df3942': {status:'duplicate', category:2, kind:'unknown'},
    'brand-export-17ee8c71377599072a064bd3': {status:'duplicate', category:2, kind:'unknown'},
    'brand-export-4be48e64363d462628c4ffbb': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-1695832874e00f7503e4c26f': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-16382bdf3b7b793334e47e75': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-2d1580daab98ea1ee1d3461c': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-15a9c7e39be7c595d236d16a': {status:'duplicate', category:2, kind:'unknown'},
    'brand-export-cc93de61246da5d93a08cca4': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-d51f9dacca844e799f064a5f': {status:'duplicate', category:10, kind:'unknown'},
    'brand-export-2f56856b9537cbfa261db43c': {status:'duplicate', category:6, kind:'unknown'},
    'brand-export-4fbb83278c16108dd85618dd': {status:'duplicate', category:10, kind:'unknown'},
    'brand-export-24c67202d3360dcec7d1969f': {status:'duplicate', category:6, kind:'unknown'},
    'brand-export-5859f28490b3e8456cfca6ad': {status:'duplicate', category:6, kind:'unknown'},
    'brand-export-e09fbc4627b5bbca04a01a1c': {status:'duplicate', category:16, kind:'unknown'},
    'brand-export-7617a3f8ec24f265d074967c': {status:'duplicate', category:10, kind:'unknown'},
    'brand-export-93b0617c1a5a776710eab050': {status:'duplicate', category:11, kind:'unknown'},
    'brand-export-885c013138314b174728a266': {status:'duplicate', category:20, kind:'unknown'},
    'brand-export-c30eb16181b9538205dd73ee': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-3bb49189afce7372dfc66d5c': {status:'duplicate', category:0, kind:'unknown'},
    'brand-export-43f13296e5e1fc710b79834d': {status:'duplicate', category:10, kind:'unknown'},
    'brand-export-ede34e1c7d84e1b529bcae22': {status:'duplicate', category:12, kind:'unknown'},
    'brand-export-c943f625399511e94988a902': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-41032878dc7fa9db2276d17b': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-fb2e07aa90ab68565d9d5d0b': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-463eff5c55f83be2fa0c2c31': {status:'duplicate', category:19, kind:'unknown'},
    'brand-export-9be5b36fc92f5f00b1bea5ea': {status:'duplicate', category:10, kind:'unknown'},
    'brand-export-2b04b4c3db169dee07803535': {status:'duplicate', category:10, kind:'unknown'},
    'brand-export-196b8f0b25cd49ee23aed12d': {status:'duplicate', category:2, kind:'unknown'},
    'brand-export-587ffb7b672ef9eef1113412': {status:'duplicate', category:17, kind:'unknown'},
    'brand-export-0f8fbb3c74643c9bbebc7bec': {status:'duplicate', category:18, kind:'unknown'},
    'brand-export-a474219c09d553a913e8a847': {status:'duplicate', category:0, kind:'unknown'},
    'brand-export-836ec6ebfcd2c37ed1690e24': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-d24d7fc8b19c02e9ef6ea8ef': {status:'duplicate', category:10, kind:'unknown'},
    'brand-export-82cdc0c8b2bf34da72277fa3': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-ac5622f5babf4e3a42f068b2': {status:'duplicate', category:15, kind:'unknown'},
    'brand-export-be6cae20751c0675d726fb58': {status:'duplicate', category:2, kind:'unknown'},
    'brand-export-d49d793ac0750a157cb8f6ca': {status:'duplicate', category:10, kind:'unknown'},
    'brand-export-2490697ce9cd918dc6ab40e3': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-f487d1d7ec577ef8fc701a9c': {status:'duplicate', category:0, kind:'unknown'},
    'brand-export-21922616372cad2e3fe77799': {status:'duplicate', category:20, kind:'unknown'},
    'brand-export-cde8b6c438e76fb0b981b4d1': {status:'duplicate', category:20, kind:'unknown'},
    'brand-export-75bc4392ad81d8183e43e750': {status:'duplicate', category:24, kind:'unknown'},
    'brand-export-86cae47ec65195d7956f1227': {status:'duplicate', category:24, kind:'unknown'},
    'brand-export-789cd349fd1ab9d60f4f5de5': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-d4ea33f9a1c10aa223059e91': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-6edf50312f0c13a808e1d70c': {status:'duplicate', category:2, kind:'unknown'},
    'brand-export-7b708515a71627b11b4e348e': {status:'duplicate', category:4, kind:'unknown'},
    'brand-export-ffb1a5577810046c9d94bf8c': {status:'duplicate', category:24, kind:'unknown'},
    'brand-export-372c18d94ff8ac2a5d46d3f9': {status:'duplicate', category:24, kind:'unknown'},
    'brand-export-6925965319e7a2b3d9b4109e': {status:'duplicate', category:24, kind:'unknown'},
    'brand-export-f3adafe822b9098a3a0fe9cd': {status:'duplicate', category:27, kind:'unknown'}
  });
  const cocaIds=new Set(["review-ten1-1-28-0","review-ten2-0-2","review-ten2-0-3","review-ten2-0-4","review-ten2-0-5","review-ten2-0-6","review-ten2-0-7","review-ten2-0-8","review-ten2-0-9","review-ten2-0-10","review-ten2-0-11","review-ten2-0-12","review-ten2-0-13","review-ten2-0-14","review-ten2-1-3","review-ten2-1-4","review-ten2-1-5","review-ten2-1-6","review-ten2-1-7","review-ten2-1-8","review-ten2-1-9","review-ten2-1-11","review-ten2-1-12","review-ten2-1-13","review-ten2-1-14","review-ten2-1-15","review-ten2-1-16","review-white-night-coca-0","review-white-night-coca-1","review-white-night-coca-2","review-white-night-coca-3","review-white-night-coca-shop","review-white-night-frame-19","review-white-night-frame-20","review-white-night-frame-21","review-white-night-frame-23","review-brand-grow-share-a-coke-toast","review-brand-grow-share-a-coke-prompt","review-coca-recycle-6","review-coca-recycle-7","review-coke-cocreating-7","review-coke-cocreating-8","review-coke-cocreating-9","review-coke-cocreating-10","review-coke-cocreating-17","review-coke-cocreating-23","review-coke-cocreating-24","review-coke-cocreating-25","review-coke-festival-28","review-coke-festival-31","review-coke-festival-32","review-minimalism-62","review-coca-two-25-0","review-coca-two-26-0","review-coca-two-26-1","review-coca-two-27-0","review-coca-two-27-1","review-coca-two-27-2","review-coca-board-15-1-1","review-coca-board-15-1-2","review-coca-board-15-1-3","review-coca-board-15-1-4","review-coca-board-15-2-1","review-coca-board-15-2-2","review-coca-board-15-2-3","review-coca-board-15-2-4","review-coca-board-16-1-1","review-coca-board-16-1-2","review-coca-board-16-1-3","review-coca-board-16-1-4","review-coca-board-16-2-1","review-coca-board-16-2-2","review-coca-board-16-2-3","review-coca-board-16-2-4","review-coca-board-17-1-1","review-coca-board-17-1-2","review-coca-board-17-1-3","review-coca-board-17-1-4","review-coca-board-17-2-1","review-coca-board-17-2-2","review-coca-board-17-2-3","review-coca-board-17-2-4","review-coca-board-18-1-1","review-coca-board-18-1-2","review-coca-board-18-1-3","review-coca-board-18-1-4","review-coca-board-18-2-1","review-coca-board-18-2-2","review-coca-board-18-2-3","review-coca-board-18-2-4","review-coca-board-19-1-1","review-coca-board-19-1-3","review-coca-board-19-1-4","review-coca-board-19-2-1","review-coca-board-19-2-2","review-coca-board-19-2-3","review-coca-board-19-2-4","review-coca-board-20-1-1","review-coca-board-20-1-2","review-coca-board-20-1-3","review-coca-board-20-1-4","review-coca-board-20-2-1","review-coca-board-20-2-2","review-coca-board-20-2-3","review-coca-board-20-2-4","review-coca-board-21-1-1","review-coca-board-21-1-2","review-coca-board-21-1-3","review-coca-board-21-1-4","review-coca-board-21-2-1","review-coca-board-21-2-2","review-coca-board-21-2-3","review-coca-board-21-2-4","review-coca-board-22-1-1","review-coca-board-22-1-2","review-coca-board-22-1-3","review-coca-board-22-1-4","review-coca-board-22-2-1","review-coca-board-22-2-2","review-coca-board-22-2-3","review-coca-board-22-2-4","review-coca-board-23-1-1","review-coca-board-23-1-2","review-coca-board-23-1-3","review-coca-board-23-2-2","review-coca-board-23-2-3","review-coca-board-24-1-3","review-coca-board-24-2-1","review-coca-board-24-2-2","review-coca-board-24-2-3","review-coca-board-24-3-1","review-coca-board-24-3-2","review-coca-board-24-3-3","review-coca-final-017","review-coca-final-018","review-coca-final-019","review-coca-final-021","review-coca-final-022","review-coca-final-023","review-coca-final-024","review-coca-final-025","review-coca-final-026","review-coca-final-027","review-coca-final-028","review-coca-final-029","review-coca-final-030","review-coca-final-031","review-coca-final-032","review-coca-final-033","review-coca-final-034","review-coca-final-035","review-coca-final-036","review-coca-final-037","review-coca-final-038","review-coca-final-039","review-coca-final-040","review-coca-final-041","review-coca-final-042","review-coca-final-043","review-coca-final-044","review-coca-final-045","review-coca-final-046","review-coca-final-047","review-coca-final-048","review-coca-final-049","review-coca-final-050","review-coca-final-051","review-coca-final-052","review-coca-final-053","review-coca-final-054","review-coca-final-055","review-coca-final-056","review-coca-final-057","review-coca-final-058","review-coca-final-059","review-coca-final-060","review-coca-final-061","review-coca-final-062","review-coca-final-063","review-coca-final-064","review-coca-final-065","review-coca-final-066","review-coca-final-067","review-coca-final-068","review-coca-final-069","review-coca-final-070","review-coca-final-071","review-coca-final-074","review-coca-final-075","review-coca-final-076","review-coca-final-077","review-coca-final-078","review-coca-final-079","review-brandkey-long-128-574","review-brandkey-last-94-448","review-brandkey-last-95-451","review-brandkey-last-96-454","review-insight-c-120","review-collaboration-4-31","review-pp-media-14","review-pp-media-18","review-tuesday2-74","review-brandkey-last-128"]);
  function read(){ try { const value=JSON.parse(localStorage.getItem(KEY)||'{}'),local=value&&typeof value==='object'&&!Array.isArray(value)?value:{};if(localStorage.getItem('misha-coca-category-migration-v1')!=='done'){for(const id of cocaIds)if(local[id]&&typeof local[id]==='object')local[id]={...local[id],category:31};localStorage.setItem(KEY,JSON.stringify(local));localStorage.setItem('misha-coca-category-migration-v1','done');}if(localStorage.getItem('misha-buick-category-correction-v1')!=='done'){const ids=['review-script360-15-00','review-script360-16-00','review-script360-17-00','review-script360-18-01'],edits=JSON.parse(localStorage.getItem('misha-atlas-local-card-edits-v1')||'{}'),config=JSON.parse(localStorage.getItem('misha-atlas-category-settings-v1')||'{}'),custom=JSON.parse(localStorage.getItem('misha-atlas-custom-categories-v1')||'[]'),wrong=custom.filter(g=>g.name==='מהלך פרסומי').map(g=>String(g.index));for(const id of ids){local[id]={...(local[id]||{}),status:'approved',category:26,kind:'ad'};const old=edits[id]||{};edits[id]={...old,categories:[...new Set([...(old.categories||[]).filter(x=>!wrong.includes(String(x))),26])]};}config.deleted=[...new Set([...(config.deleted||[]).map(String),...wrong])];localStorage.setItem('misha-atlas-local-card-edits-v1',JSON.stringify(edits));localStorage.setItem('misha-atlas-category-settings-v1',JSON.stringify(config));localStorage.setItem(KEY,JSON.stringify(local));localStorage.setItem('misha-buick-category-correction-v1','done');}return {...defaults,...local}; } catch { return {...defaults}; } }
  function write(state){ localStorage.setItem(KEY,JSON.stringify(state)); }
  function approvedCards(candidates,groups){
    const state=read(),validGroups=new Set(groups.map(g=>g.index));
    return candidates.flatMap(c=>{
      const decision=state[c.id],index=Number(decision?.category);
      if(decision?.status!=='approved'||!validGroups.has(index))return [];
      const isAd=decision.kind==='ad';
      return [{...c,id:c.id,techniqueIndex:index,brand:c.brand,brandStatus:c.verifiedPublication?'visible':'unverified',title:c.title,observation:c.observation,message:c.message||(isAd?'מודעה שסווגה לאחר אישור ידני.':'דוגמת לימוד לטכניקה חזותית.'),mechanism:c.mechanism,decode:c.decode||c.mechanism,execution:c.execution||'תמונה שחולצה מתוך המצגת וסווגה ידנית.',takeaway:c.takeaway||c.proposalReason,visibleText:c.visibleText||'',note:c.note||`מקור: ${c.source}. סיווג אושר ידנית; פרסום וייחוס לא אומתו.`,image:c.image,thumbnail:c.thumbnail||c.image,width:c.width,height:c.height,sourceUrl:c.sourceUrl||'',externalSources:c.externalSources||[],supplemental:true,unverifiedPublication:!c.verifiedPublication}];
    });
  }
  window.ImageReviewStore={KEY,read,write,approvedCards};
})();
