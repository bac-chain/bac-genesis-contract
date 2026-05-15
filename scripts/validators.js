const web3 = require("web3");
const RLP = require("rlp");

// Configure
const validators = [
  {
    consensusAddr: "0xc631BeAE285e113E51741e51C38cECb28d185707",
    feeAddr: "0xc631BeAE285e113E51741e51C38cECb28d185707",
    bbcFeeAddr: "0xc631BeAE285e113E51741e51C38cECb28d185707",
    votingPower: 0x268435456,
  },
  {
    consensusAddr: "0xB2149f59a835392beE635301926a27278248a77C",
    feeAddr: "0xB2149f59a835392beE635301926a27278248a77C",
    bbcFeeAddr: "0xB2149f59a835392beE635301926a27278248a77C",
    votingPower: 0x268435456,
  },
  {
    consensusAddr: "0xB5aFCa997a9F98cfa93fD3e82A05aCF80423Bd2F",
    feeAddr: "0xB5aFCa997a9F98cfa93fD3e82A05aCF80423Bd2F",
    bbcFeeAddr: "0xB5aFCa997a9F98cfa93fD3e82A05aCF80423Bd2F",
    votingPower: 0x268435456,
  },
];
const bLSPublicKeys = [
  "0xb92c68a5f470a1112c8a44c5c3c91a4abf98e25845b679e4ef729608ce5783a2a17110065da282b38d2248cee71fae46",
  "0x8256123e38b6e563f72f6b295dcaa9a4f77a14a8968cc822d187699e8f3adf799cc2ad798490ae314ae6e2984a406a35",
  "0x8bc76a300179d2d9a7a43a5a20adc0203f7b7ad7d08caba755c77ccd331b2a4680394fd3563a1ecf255d66dd63aa825e",
];

// ======== Do not edit below ========
function generateExtraData(validators) {
  let extraVanity = Buffer.alloc(32);
  let validatorsBytes = extraDataSerialize(validators);
  let extraSeal = Buffer.alloc(65);
  return Buffer.concat([extraVanity, validatorsBytes, extraSeal]);
}

function extraDataSerialize(validators) {
  let n = validators.length;
  let arr = [];
  for (let i = 0; i < n; i++) {
    let validator = validators[i];
    arr.push(Buffer.from(web3.utils.hexToBytes(validator.consensusAddr)));
  }
  return Buffer.concat(arr);
}

function validatorUpdateRlpEncode(validators, bLSPublicKeys) {
  let n = validators.length;
  let vals = [];
  for (let i = 0; i < n; i++) {
    vals.push([
      validators[i].consensusAddr,
      validators[i].bbcFeeAddr,
      validators[i].feeAddr,
      validators[i].votingPower,
      bLSPublicKeys[i],
    ]);
  }
  let pkg = [0x00, vals];
  return web3.utils.bytesToHex(RLP.encode(pkg));
}

extraValidatorBytes = generateExtraData(validators);
// init_validator_set_bytes
validatorSetBytes = validatorUpdateRlpEncode(validators, bLSPublicKeys);
console.log("init_validator_set_bytes:", validatorSetBytes);

exports = module.exports = {
  extraValidatorBytes: extraValidatorBytes,
  validatorSetBytes: validatorSetBytes,
};
