Blockly.Blocks['1795868551209'] = {
  init: function() {
    this.jsonInit({
      "type": "1795868551209",
      "message0": "four_bigright2",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": "#EDC611",
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795868551209'] = function(block) {
  let code = "MOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35)\nMOTOsetspeed(10)\nMOTOmove19(93,10,183,103,122,78,128,102,111,190,21,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,183,46,89,22,148,72,111,190,21,130,99,142,71,131,0,0,100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93,10,183,82,85,10,159,89,111,190,21,127,52,80,93,109,0,0,100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\nMOTOsetspeed(30)\nMOTOmove19(93,10,183,103,122,78,128,102,111,190,21,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\n";
  return code;
}

Blockly.Python['1795868551209'] = function(block) {
  let code = "base_action.action('four_bigright2')\n";
  return code;
}

