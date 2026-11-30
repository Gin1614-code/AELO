Blockly.Blocks['1795855002509'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855002509",
      "message0": "four_bigleft1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855002509'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35,0,0,0)\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 183, 95, 117, 83, 114, 96, 111, 190, 21, 95, 84, 115, 84, 97, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 44, 96, 61, 123, 60, 111, 190, 21, 126, 103, 142, 76, 112, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 69, 143, 112, 109, 93, 111, 190, 21, 117, 109, 180, 55, 109, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 95, 117, 83, 114, 96, 111, 190, 21, 95, 84, 115, 84, 97, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\n";
  return code;
}

Blockly.Python['1795855002509'] = function(block) {
  let code = "base_action.action('four_bigleft1')\n";
  return code;
}

