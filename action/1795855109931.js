Blockly.Blocks['1795855109931'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855109931",
      "message0": "four_rightturn101",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855109931'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,85,85,85,85,45,30,30,30,85,85,85,85,45,0,0,0)\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 99, 83, 55, 118, 97, 111, 190, 21, 104, 103, 145, 70, 104, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 99, 83, 55, 118, 93, 111, 190, 21, 104, 103, 145, 70, 97, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 100, 93, 65, 119, 96, 111, 190, 21, 100, 112, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 100, 88, 55, 124, 100, 111, 190, 21, 100, 112, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855109931'] = function(block) {
  let code = "base_action.action('four_rightturn101')\n";
  return code;
}

