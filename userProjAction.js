Blockly.Blocks['1795815915100'] = {
  init: function() {
    this.jsonInit({
      "type": "1795815915100",
      "message0": "one_rightturn30",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795815915100'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,75,65,65,65,65,20,20,20,75,65,65,65,65,0,0,0)\nMOTOsetspeed(24)\nMOTOmove19(64, 18, 161, 95, 106, 55, 143, 95, 140, 184, 43, 105, 142, 145, 103, 105, 0, 0, 100)\nMOTOwait()\nDelayMs(200)\nMOTOsetspeed(30)\nMOTOmove19(64, 19, 161, 100, 93, 55, 124, 100, 140, 184, 43, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(64, 19, 185, 100, 90, 55, 127, 100, 140, 184, 15, 100, 110, 145, 73, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795815915100'] = function(block) {
  let code = "base_action.action('one_rightturn30')\n";
  return code;
}

Blockly.Blocks['1795816183535'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816183535",
      "message0": "boxdown",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816183535'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(64, 54, 189, 100, 91, 55, 129, 100, 138, 151, 15, 100, 109, 145, 71, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816183535'] = function(block) {
  let code = "base_action.action('boxdown')\n";
  return code;
}

Blockly.Blocks['1795816187021'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816187021",
      "message0": "four_bigleft",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816187021'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35,0,0,0)\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 163, 95, 117, 83, 114, 96, 110, 190, 40, 95, 84, 115, 84, 97, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 44, 96, 61, 123, 60, 110, 190, 40, 126, 103, 142, 76, 112, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 69, 143, 112, 109, 93, 110, 190, 40, 117, 109, 180, 55, 109, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 95, 117, 83, 114, 96, 110, 190, 40, 95, 84, 115, 84, 97, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\n";
  return code;
}

Blockly.Python['1795816187021'] = function(block) {
  let code = "base_action.action('four_bigleft')\n";
  return code;
}

Blockly.Blocks['1795816190644'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816190644",
      "message0": "four_bigright",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816190644'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35,0,0,0)\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 163, 103, 122, 78, 128, 102, 110, 190, 40, 104, 76, 119, 73, 103, 0, 0, 99)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 46, 89, 22, 148, 72, 110, 190, 40, 131, 61, 127, 64, 131, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 82, 85, 10, 159, 89, 110, 190, 40, 127, 52, 80, 93, 109, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 103, 122, 78, 128, 102, 110, 190, 40, 104, 76, 119, 73, 103, 0, 0, 99)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\n";
  return code;
}

Blockly.Python['1795816190644'] = function(block) {
  let code = "base_action.action('four_bigright')\n";
  return code;
}

Blockly.Blocks['1795816194353'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816194353",
      "message0": "four_boxup",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816194353'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(93, 30, 100, 100, 93, 55, 124, 100, 110, 170, 100, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 56, 115, 65, 127, 150, 51, 78, 110, 141, 101, 142, 81, 50, 153, 122, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 30, 171, 57, 142, 150, 48, 66, 110, 160, 32, 143, 60, 50, 151, 140, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 49, 166, 47, 154, 142, 47, 62, 110, 160, 39, 156, 45, 57, 153, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 47, 154, 142, 47, 62, 110, 160, 31, 156, 45, 57, 153, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 47, 154, 142, 47, 62, 110, 190, 40, 156, 45, 57, 153, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 57, 140, 150, 69, 62, 110, 190, 40, 138, 85, 50, 152, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 97, 107, 150, 59, 99, 110, 190, 40, 99, 96, 50, 144, 98, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 98, 102, 77, 115, 98, 110, 190, 40, 99, 99, 123, 86, 98, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816194353'] = function(block) {
  let code = "base_action.action('four_boxup')\n";
  return code;
}

Blockly.Blocks['1795816197005'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816197005",
      "message0": "four_front1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816197005'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 163, 90, 91, 48, 129, 88, 110, 190, 40, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 125, 95, 110, 90, 110, 190, 40, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 113, 37, 156, 88, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 107, 100, 56, 124, 111, 110, 190, 40, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 106, 95, 54, 123, 113, 110, 190, 40, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(25)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816197005'] = function(block) {
  let code = "base_action.action('four_front1')\n";
  return code;
}

Blockly.Blocks['1795816200945'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816200945",
      "message0": "four_front2",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816200945'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 163, 90, 91, 48, 129, 88, 110, 190, 40, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 125, 95, 110, 90, 110, 190, 40, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 113, 37, 156, 88, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 107, 100, 56, 124, 111, 110, 190, 40, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 右腿抬腿\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 106, 95, 54, 123, 113, 110, 190, 40, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- ad2\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 106, 93, 54, 123, 111, 110, 190, 40, 114, 87, 167, 44, 113, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 88, 71, 45, 107, 90, 110, 190, 40, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 163, 86, 110, 95, 100, 90, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(25)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816200945'] = function(block) {
  let code = "base_action.action('four_front2')\n";
  return code;
}

Blockly.Blocks['1795816203608'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816203608",
      "message0": "four_front3",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816203608'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 163, 90, 91, 48, 129, 88, 110, 190, 40, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 125, 95, 110, 90, 110, 190, 40, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 113, 37, 156, 88, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 107, 100, 56, 124, 111, 110, 190, 40, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 抬右腿\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 106, 95, 54, 123, 113, 110, 190, 40, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- ad2\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 106, 93, 54, 123, 111, 110, 190, 40, 114, 66, 143, 49, 111, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 88, 71, 45, 107, 90, 110, 190, 40, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 163, 86, 110, 95, 100, 90, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 113, 37, 156, 88, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\n\n\n-- 重心向左\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 107, 100, 56, 124, 111, 110, 190, 40, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 抬右腿\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 106, 95, 54, 123, 113, 110, 190, 40, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 停步2\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816203608'] = function(block) {
  let code = "base_action.action('four_front3')\n";
  return code;
}

Blockly.Blocks['1795816206135'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816206135",
      "message0": "four_front4",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816206135'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 163, 90, 91, 48, 129, 88, 110, 190, 40, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 125, 95, 110, 90, 110, 190, 40, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 113, 37, 156, 88, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 107, 100, 56, 124, 111, 110, 190, 40, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 106, 95, 54, 123, 113, 110, 190, 40, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- ad2\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 106, 93, 54, 123, 111, 110, 190, 40, 114, 66, 143, 49, 111, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 88, 71, 45, 107, 90, 110, 190, 40, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 163, 86, 110, 95, 100, 90, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 86, 113, 37, 156, 88, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 107, 100, 56, 124, 111, 110, 190, 40, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 抬右腿\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 163, 106, 95, 54, 123, 113, 110, 190, 40, 114, 75, 105, 90, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 106, 93, 54, 123, 111, 110, 190, 40, 113, 66, 143, 49, 111, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 88, 71, 45, 107, 90, 110, 190, 40, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 163, 86, 110, 95, 100, 90, 110, 190, 40, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816206135'] = function(block) {
  let code = "base_action.action('four_front4')\n";
  return code;
}

Blockly.Blocks['1795816208632'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816208632",
      "message0": "four_leftturn10",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816208632'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,85,85,85,85,45,30,30,30,85,85,85,85,45,0,0,0)\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 96, 97, 55, 130, 96, 110, 190, 40, 101, 117, 145, 82, 103, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 96, 97, 55, 130, 103, 110, 190, 40, 101, 117, 145, 82, 107, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 100, 88, 55, 124, 100, 110, 190, 40, 100, 107, 135, 81, 104, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816208632'] = function(block) {
  let code = "base_action.action('four_leftturn10')\n";
  return code;
}

Blockly.Blocks['1795816211198'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816211198",
      "message0": "four_leftturn30",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816211198'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,75,65,65,65,65,30,20,20,65,75,65,65,65,0,0,0)\nMOTOsetspeed(24)\nMOTOmove19(93, 10, 163, 95, 67, 55, 102, 95, 110, 190, 40, 105, 85, 145, 56, 105, 0, 0, 100)\nMOTOwait()\nDelayMs(200)\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 100, 90, 55, 127, 100, 110, 190, 40, 100, 110, 145, 73, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816211198'] = function(block) {
  let code = "base_action.action('four_leftturn30')\n";
  return code;
}

Blockly.Blocks['1795816213692'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816213692",
      "message0": "four_rightturn10",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816213692'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,85,85,85,85,45,30,30,30,85,85,85,85,45,0,0,0)\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 99, 83, 55, 118, 97, 110, 190, 40, 104, 103, 145, 70, 104, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 99, 83, 55, 118, 93, 110, 190, 40, 104, 103, 145, 70, 97, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 100, 93, 65, 119, 96, 110, 190, 40, 100, 112, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 100, 88, 55, 124, 100, 110, 190, 40, 100, 112, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816213692'] = function(block) {
  let code = "base_action.action('four_rightturn10')\n";
  return code;
}

Blockly.Blocks['1795816218117'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816218117",
      "message0": "four_rightturn30",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816218117'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,75,65,65,65,65,20,20,20,75,65,65,65,65,0,0,0)\nMOTOsetspeed(24)\nMOTOmove19(93, 10, 163, 95, 106, 55, 143, 95, 110, 190, 40, 105, 142, 145, 103, 105, 0, 0, 100)\nMOTOwait()\nDelayMs(200)\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 100, 93, 55, 124, 100, 110, 190, 40, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 163, 100, 90, 55, 127, 100, 110, 190, 40, 100, 110, 145, 73, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816218117'] = function(block) {
  let code = "base_action.action('four_rightturn30')\n";
  return code;
}

Blockly.Blocks['1795816224146'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816224146",
      "message0": "four_smallright",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816224146'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,45,65,65,65,65,30,30,30,45,65,65,65,65,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 100, 89, 55, 124, 100, 110, 190, 40, 100, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,85,95,85,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 82, 88, 53, 124, 99, 110, 190, 40, 110, 111, 146, 76, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(17)\nMOTOmove19(93, 10, 163, 82, 88, 53, 124, 99, 110, 190, 40, 99, 111, 146, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(17)\nMOTOmove19(93, 10, 163, 94, 88, 54, 124, 85, 110, 190, 40, 105, 111, 146, 76, 95, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,55,55,55,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOrigid16(20,20,20,85,55,55,55,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(18)\nMOTOmove19(93, 10, 163, 100, 89, 55, 124, 100, 110, 190, 40, 100, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816224146'] = function(block) {
  let code = "base_action.action('four_smallright')\n";
  return code;
}

Blockly.Blocks['1795816221717'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816221717",
      "message0": "four_smallleft",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816221717'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,45,65,65,65,65,30,30,30,45,65,65,65,65,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 100, 89, 55, 124, 100, 110, 190, 40, 102, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,85,95,85,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 95, 86, 53, 123, 89, 110, 190, 40, 121, 110, 145, 75, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(25)\nMOTOmove19(93, 10, 163, 95, 86, 53, 123, 99, 110, 190, 40, 108, 110, 146, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(25)\nMOTOmove19(93, 10, 163, 95, 89, 54, 124, 105, 110, 190, 40, 106, 110, 146, 76, 115, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,85,95,85,85,20,20,20,85,55,55,55,85,0,0,0)\nMOTOrigid16(20,20,20,85,55,55,55,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 163, 100, 89, 55, 124, 100, 110, 190, 40, 100, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816221717'] = function(block) {
  let code = "base_action.action('four_smallleft')\n";
  return code;
}

Blockly.Blocks['1795816244000'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816244000",
      "message0": "one_front1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816244000'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(68, 18, 169, 100, 93, 55, 124, 100, 136, 184, 32, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(68, 18, 169, 90, 91, 48, 129, 88, 136, 184, 32, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 125, 95, 110, 90, 136, 184, 32, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 113, 37, 156, 88, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 107, 100, 56, 124, 111, 136, 184, 32, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 106, 95, 54, 123, 113, 136, 184, 32, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(25)\nMOTOmove19(68, 18, 169, 100, 93, 55, 124, 100, 136, 184, 32, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816244000'] = function(block) {
  let code = "base_action.action('one_front1')\n";
  return code;
}

Blockly.Blocks['1795816247851'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816247851",
      "message0": "one_front2",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816247851'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(68, 18, 169, 100, 93, 55, 124, 100, 136, 184, 32, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(68, 18, 169, 90, 91, 48, 129, 88, 136, 184, 32, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 125, 95, 110, 90, 136, 184, 32, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 113, 37, 156, 88, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 107, 100, 56, 124, 111, 136, 184, 32, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 右腿抬腿\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 106, 95, 54, 123, 113, 136, 184, 32, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- ad2\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 106, 93, 54, 123, 111, 136, 184, 32, 114, 87, 167, 44, 113, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 88, 71, 45, 107, 90, 136, 184, 32, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(68, 18, 169, 86, 110, 95, 100, 90, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(25)\nMOTOmove19(68, 18, 169, 100, 93, 55, 124, 100, 136, 184, 32, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816247851'] = function(block) {
  let code = "base_action.action('one_front2')\n";
  return code;
}

Blockly.Blocks['1795816251071'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816251071",
      "message0": "one_front3",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816251071'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(68, 18, 169, 100, 93, 55, 124, 100, 136, 184, 32, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(68, 18, 169, 90, 91, 48, 129, 88, 136, 184, 32, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 125, 95, 110, 90, 136, 184, 32, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 113, 37, 156, 88, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 107, 100, 56, 124, 111, 136, 184, 32, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 抬右腿\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 106, 95, 54, 123, 113, 136, 184, 32, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- ad2\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 106, 93, 54, 123, 111, 136, 184, 32, 114, 66, 143, 49, 111, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 88, 71, 45, 107, 90, 136, 184, 32, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(68, 18, 169, 86, 110, 95, 100, 90, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 113, 37, 156, 88, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\n\n\n-- 重心向左\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 107, 100, 56, 124, 111, 136, 184, 32, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 抬右腿\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 106, 95, 54, 123, 113, 136, 184, 32, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 停步2\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 100, 93, 55, 124, 100, 136, 184, 32, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816251071'] = function(block) {
  let code = "base_action.action('one_front3')\n";
  return code;
}

Blockly.Blocks['1795816259660'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816259660",
      "message0": "one_front4",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816259660'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(68, 18, 169, 100, 93, 55, 124, 100, 136, 184, 32, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(68, 18, 169, 90, 91, 48, 129, 88, 136, 184, 32, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 125, 95, 110, 90, 136, 184, 32, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 113, 37, 156, 88, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 107, 100, 56, 124, 111, 136, 184, 32, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 106, 95, 54, 123, 113, 136, 184, 32, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- ad2\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 106, 93, 54, 123, 111, 136, 184, 32, 114, 66, 143, 49, 111, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 88, 71, 45, 107, 90, 136, 184, 32, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(68, 18, 169, 86, 110, 95, 100, 90, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 86, 113, 37, 156, 88, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 107, 100, 56, 124, 111, 136, 184, 32, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 抬右腿\nMOTOsetspeed(45)\nMOTOmove19(68, 18, 169, 106, 95, 54, 123, 113, 136, 184, 32, 114, 75, 105, 90, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68, 18, 169, 106, 93, 54, 123, 111, 136, 184, 32, 113, 66, 143, 49, 111, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 88, 71, 45, 107, 90, 136, 184, 32, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(68, 18, 169, 86, 110, 95, 100, 90, 136, 184, 32, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 18, 169, 100, 93, 55, 124, 100, 136, 184, 32, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816259660'] = function(block) {
  let code = "base_action.action('one_front4')\n";
  return code;
}

Blockly.Blocks['1795816263317'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816263317",
      "message0": "one_leftturn10",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816263317'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,85,85,85,85,45,30,30,30,85,85,85,85,45,0,0,0)\nMOTOsetspeed(20)\nMOTOmove19(64, 19, 185, 96, 97, 55, 130, 96, 140, 184, 15, 101, 117, 145, 82, 103, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(64, 19, 185, 96, 97, 55, 130, 103, 140, 184, 15, 101, 117, 145, 82, 107, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(64, 19, 185, 100, 88, 55, 124, 100, 140, 184, 15, 100, 107, 135, 81, 104, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(64, 19, 185, 100, 93, 55, 124, 100, 140, 184, 15, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816263317'] = function(block) {
  let code = "base_action.action('one_leftturn10')\n";
  return code;
}

Blockly.Blocks['1795816267035'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816267035",
      "message0": "one_leftturn30",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816267035'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,75,65,65,65,65,30,20,20,65,75,65,65,65,0,0,0)\nMOTOsetspeed(24)\nMOTOmove19(64, 18, 161, 95, 67, 55, 102, 95, 140, 184, 43, 105, 85, 145, 56, 105, 0, 0, 100)\nMOTOwait()\nDelayMs(200)\nMOTOsetspeed(30)\nMOTOmove19(64, 19, 161, 100, 93, 55, 124, 100, 140, 184, 43, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(64, 19, 185, 100, 90, 55, 127, 100, 140, 184, 15, 100, 110, 145, 73, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816267035'] = function(block) {
  let code = "base_action.action('one_leftturn30')\n";
  return code;
}

Blockly.Blocks['1795816270078'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816270078",
      "message0": "one_rightturn10",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816270078'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,85,85,85,85,45,30,30,30,85,85,85,85,45,0,0,0)\nMOTOsetspeed(20)\nMOTOmove19(64, 19, 185, 99, 83, 55, 118, 97, 140, 184, 15, 104, 103, 145, 70, 104, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(64, 19, 185, 99, 83, 55, 118, 93, 140, 184, 15, 104, 103, 145, 70, 97, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(64, 19, 185, 100, 93, 65, 119, 96, 140, 184, 15, 100, 112, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(64, 19, 185, 100, 88, 55, 124, 100, 140, 184, 15, 100, 112, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816270078'] = function(block) {
  let code = "base_action.action('one_rightturn10')\n";
  return code;
}

Blockly.Blocks['1795816279294'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816279294",
      "message0": "one_smallleft",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816279294'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,45,65,65,65,65,30,30,30,45,65,65,65,65,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(64, 18, 180, 100, 89, 55, 124, 100, 140, 184, 25, 102, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,85,95,85,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(64, 18, 180, 95, 86, 53, 123, 89, 140, 184, 25, 121, 110, 145, 75, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(25)\nMOTOmove19(64, 18, 180, 95, 86, 53, 123, 99, 140, 184, 25, 108, 110, 146, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(25)\nMOTOmove19(64, 18, 180, 95, 89, 54, 124, 105, 140, 184, 25, 106, 110, 146, 76, 115, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,85,95,85,85,20,20,20,85,55,55,55,85,0,0,0)\nMOTOrigid16(20,20,20,85,55,55,55,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(64, 18, 180, 100, 89, 55, 124, 100, 140, 184, 25, 100, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816279294'] = function(block) {
  let code = "base_action.action('one_smallleft')\n";
  return code;
}

Blockly.Blocks['1795816281984'] = {
  init: function() {
    this.jsonInit({
      "type": "1795816281984",
      "message0": "one_smallright",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795816281984'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,45,65,65,65,65,30,30,30,45,65,65,65,65,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(64, 18, 180, 100, 89, 55, 124, 100, 140, 184, 25, 100, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,85,95,85,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(64, 18, 180, 82, 88, 53, 124, 99, 140, 184, 25, 110, 111, 146, 76, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(17)\nMOTOmove19(64, 18, 180, 82, 88, 53, 124, 99, 140, 184, 25, 99, 111, 146, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(17)\nMOTOmove19(64, 18, 180, 94, 88, 54, 124, 85, 140, 184, 25, 105, 111, 146, 76, 95, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,55,55,55,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOrigid16(20,20,20,85,55,55,55,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(18)\nMOTOmove19(64, 18, 180, 100, 89, 55, 124, 100, 140, 184, 25, 100, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795816281984'] = function(block) {
  let code = "base_action.action('one_smallright')\n";
  return code;
}

Blockly.Blocks['Take_three_slow_steps_forward'] = {
  init: function () {
    this.jsonInit({
      type: 'Take_three_slow_steps_forward',
      message0: '%{BKY_TAKE_THREE_SLOW_STEPS_FORWARD}',
      previousStatement: 'motion_block',
      nextStatement: 'motion_block',
      colour: '#48BCBC',
      toolip: '',
      helpUrl: '',
    });
  }
};

Blockly.Lua['Take_three_slow_steps_forward'] = function (block) {
  const code = [
    'MOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65)',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 35, 100, 90, 91, 48, 129, 88, 120, 165, 100, 94, 107, 146, 76, 89)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 90, 86, 125, 95, 110, 90, 120, 165, 90, 94, 107, 146, 76, 87)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 90, 86, 113, 37, 156, 88, 120, 165, 90, 94, 107, 146, 77, 89)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 35, 90, 107, 100, 56, 124, 111, 120, 165, 90, 112, 129, 155, 93, 110)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 110, 106, 95, 54, 123, 113, 120, 165, 110, 114, 75, 105, 90, 110)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 110, 106, 93, 54, 123, 111, 120, 165, 110, 114, 87, 163, 44, 112)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 35, 110, 88, 71, 45, 107, 90, 120, 165, 110, 93, 100, 144, 76, 89)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 90, 86, 125, 95, 110, 90, 120, 165, 90, 94, 107, 146, 76, 87)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 90, 86, 113, 37, 156, 88, 120, 165, 90, 94, 107, 146, 77, 89)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 35, 90, 107, 100, 56, 124, 111, 120, 165, 90, 112, 129, 155, 93, 110)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 110, 106, 95, 54, 123, 113, 120, 165, 110, 114, 75, 105, 90, 110)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 110, 106, 93, 54, 123, 111, 120, 165, 110, 114, 87, 163, 44, 112)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 35, 110, 88, 71, 45, 107, 90, 120, 165, 110, 93, 100, 144, 76, 89)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 90, 86, 125, 95, 110, 90, 120, 165, 90, 94, 107, 146, 76, 87)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 90, 86, 113, 37, 156, 88, 120, 165, 90, 94, 107, 146, 77, 89)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 35, 90, 107, 100, 56, 124, 111, 120, 165, 90, 112, 129, 155, 93, 110)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 110, 106, 95, 54, 123, 113, 120, 165, 110, 114, 75, 105, 90, 110)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 110, 106, 93, 54, 123, 111, 120, 165, 110, 114, 87, 163, 44, 112)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 35, 110, 88, 71, 45, 107, 90, 120, 165, 110, 93, 100, 144, 76, 89)',
    'MOTOwait()',
    'MOTOsetspeed(30)',
    'MOTOmove16(80, 35, 90, 86, 110, 95, 100, 90, 120, 165, 90, 94, 107, 146, 77, 89)',
    'MOTOwait()',
    'MOTOsetspeed(20)',
    'MOTOmove16(80, 35, 100, 90, 91, 48, 129, 88, 120, 165, 100, 94, 107, 146, 76, 89)',
    'MOTOwait()',
    'MOTOsetspeed(10)',
    'MOTOmove16(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100)',
    'MOTOwait()',
    '',
  ];
  return code.join('\n');
}

Blockly.Python['Take_three_slow_steps_forward'] = function (block) {
  var code = "base_action.action('" + Blockly.Msg['TAKE_THREE_SLOW_STEPS_FORWARD'] + "')\n";
  return code;
}

Blockly.Blocks['1795844387471'] = {
  init: function() {
    this.jsonInit({
      "type": "1795844387471",
      "message0": "1_boxup",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795844387471'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(80, 30, 100, 100, 93, 55, 124, 100, 120, 170, 100, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(80, 56, 115, 65, 127, 150, 51, 78, 118, 141, 101, 142, 81, 50, 153, 122, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(88, 73, 149, 57, 142, 150, 48, 66, 119, 126, 32, 143, 60, 50, 151, 140, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68, 49, 166, 47, 154, 142, 47, 62, 120, 160, 39, 156, 45, 57, 153, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(69, 16, 163, 47, 154, 142, 47, 62, 120, 160, 31, 156, 45, 57, 153, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68, 17, 163, 47, 154, 142, 47, 62, 136, 186, 40, 156, 45, 57, 153, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68, 17, 163, 57, 140, 150, 69, 62, 136, 186, 40, 138, 85, 50, 152, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68, 17, 163, 97, 107, 150, 59, 99, 136, 186, 40, 99, 96, 50, 144, 98, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68, 17, 163, 98, 102, 77, 115, 98, 136, 186, 40, 99, 99, 123, 86, 98, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795844387471'] = function(block) {
  let code = "base_action.action('1_boxup')\n";
  return code;
}

Blockly.Blocks['1795844612710'] = {
  init: function() {
    this.jsonInit({
      "type": "1795844612710",
      "message0": "one_boxup1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": "#EDC611",
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795844612710'] = function(block) {
  let code = "MOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\nMOTOsetspeed(30)\nMOTOmove19(80,30,100,100,93,55,124,100,120,170,100,100,107,145,76,100,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(80,56,115,65,127,150,51,78,118,141,101,142,81,50,153,122,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(88,73,149,57,142,150,48,66,119,126,32,143,60,50,151,140,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68,49,166,47,154,142,47,62,120,160,39,156,45,57,153,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(69,16,163,47,154,142,47,62,120,160,31,156,45,57,153,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68,17,163,47,154,142,47,62,136,186,40,156,45,57,153,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68,17,163,57,140,150,69,62,136,186,40,138,85,50,152,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(68,17,163,97,107,150,59,99,136,186,40,99,96,50,144,98,0,0,100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(68,17,163,98,102,77,115,98,136,186,40,99,99,123,86,98,0,0,100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795844612710'] = function(block) {
  let code = "base_action.action('one_boxup1')\n";
  return code;
}

Blockly.Blocks['1795844415886'] = {
  init: function() {
    this.jsonInit({
      "type": "1795844415886",
      "message0": "1_bigleft",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795844415886'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35,0,0,0)\nMOTOsetspeed(10)\nMOTOmove19(65, 19, 170, 95, 117, 83, 114, 96, 140, 185, 33, 95, 84, 115, 84, 97, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(60, 16, 170, 44, 96, 61, 123, 60, 143, 185, 32, 126, 103, 142, 76, 112, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(60, 16, 170, 69, 143, 112, 109, 93, 145, 185, 32, 117, 109, 180, 55, 109, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(65, 19, 170, 95, 117, 83, 114, 96, 140, 185, 33, 95, 84, 115, 84, 97, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\n";
  return code;
}

Blockly.Python['1795844415886'] = function(block) {
  let code = "base_action.action('1_bigleft')\n";
  return code;
}

Blockly.Blocks['1795844816934'] = {
  init: function() {
    this.jsonInit({
      "type": "1795844816934",
      "message0": "one_bigleft1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": "#EDC611",
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795844816934'] = function(block) {
  let code = "MOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35)\nMOTOsetspeed(10)\nMOTOmove19(65,19,170,95,117,83,114,96,140,185,33,95,84,115,84,97,0,0,100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(60,16,170,44,96,61,123,60,143,185,32,126,103,142,76,112,0,0,100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(60,16,170,69,143,112,109,93,145,185,32,117,109,180,55,109,0,0,100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\nMOTOsetspeed(30)\nMOTOmove19(65,19,170,95,117,83,114,96,140,185,33,95,84,115,84,97,0,0,100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\n";
  return code;
}

Blockly.Python['1795844816934'] = function(block) {
  let code = "base_action.action('one_bigleft1')\n";
  return code;
}

Blockly.Blocks['1795844722429'] = {
  init: function() {
    this.jsonInit({
      "type": "1795844722429",
      "message0": "1_bigright",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795844722429'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35,0,0,0)\nMOTOsetspeed(10)\nMOTOmove19(64, 18, 180, 103, 122, 78, 128, 102, 140, 184, 25, 104, 76, 119, 73, 103, 0, 0, 99)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(60, 16, 180, 46, 89, 22, 148, 72, 143, 185, 25, 131, 61, 127, 64, 131, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(60, 16, 180, 82, 85, 10, 159, 89, 145, 185, 25, 127, 52, 80, 93, 109, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(64, 18, 180, 103, 122, 78, 128, 102, 140, 184, 25, 104, 76, 119, 73, 103, 0, 0, 99)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\n";
  return code;
}

Blockly.Python['1795844722429'] = function(block) {
  let code = "base_action.action('1_bigright')\n";
  return code;
}

Blockly.Blocks['1795844893513'] = {
  init: function() {
    this.jsonInit({
      "type": "1795844893513",
      "message0": "one_bigright1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": "#EDC611",
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795844893513'] = function(block) {
  let code = "MOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35)\nMOTOsetspeed(10)\nMOTOmove19(64,18,180,103,122,78,128,102,140,184,25,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(60,16,180,46,89,22,148,72,143,185,25,131,61,127,64,131,0,0,100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(60,16,180,82,85,10,159,89,145,185,25,127,52,80,93,109,0,0,100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\nMOTOsetspeed(30)\nMOTOmove19(64,18,180,103,122,78,128,102,140,184,25,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\n";
  return code;
}

Blockly.Python['1795844893513'] = function(block) {
  let code = "base_action.action('one_bigright1')\n";
  return code;
}

Blockly.Blocks['1795851693565'] = {
  init: function() {
    this.jsonInit({
      "type": "1795851693565",
      "message0": "four_boxup1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": "#EDC611",
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795851693565'] = function(block) {
  let code = "MOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\nMOTOsetspeed(30)\nMOTOmove19(93,30,100,100,93,55,124,100,110,170,100,100,107,145,76,100,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,56,115,65,127,150,51,78,110,141,101,142,81,50,153,122,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,30,171,57,142,150,48,66,110,160,32,143,60,50,151,140,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,49,166,47,154,142,47,62,110,160,39,156,45,57,153,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,163,47,154,142,47,62,110,160,31,156,45,57,153,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,163,47,154,142,47,62,110,190,40,156,45,57,153,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,163,57,140,150,69,62,110,190,40,138,85,50,152,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,163,97,107,150,59,99,110,190,40,99,96,50,144,98,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,183,98,102,77,115,98,111,190,21,99,99,123,86,98,0,0,100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795851693565'] = function(block) {
  let code = "base_action.action('four_boxup1')\n";
  return code;
}

Blockly.Blocks['1795854960556'] = {
  init: function() {
    this.jsonInit({
      "type": "1795854960556",
      "message0": "four_smallright1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795854960556'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,45,65,65,65,65,30,30,30,45,65,65,65,65,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 100, 89, 55, 124, 100, 111, 190, 21, 100, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,85,95,85,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 82, 88, 53, 124, 99, 111, 190, 21, 110, 111, 146, 76, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(17)\nMOTOmove19(93, 10, 183, 82, 88, 53, 124, 99, 111, 190, 21, 99, 111, 146, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(17)\nMOTOmove19(93, 10, 183, 94, 88, 54, 124, 85, 111, 190, 21, 105, 111, 146, 76, 95, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,55,55,55,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOrigid16(20,20,20,85,55,55,55,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(18)\nMOTOmove19(93, 10, 183, 100, 89, 55, 124, 100, 111, 190, 21, 100, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795854960556'] = function(block) {
  let code = "base_action.action('four_smallright1')\n";
  return code;
}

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

Blockly.Blocks['1795855059198'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855059198",
      "message0": "four_front11",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855059198'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 183, 90, 91, 48, 129, 88, 111, 190, 21, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 125, 95, 110, 90, 111, 190, 21, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 113, 37, 156, 88, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 107, 100, 56, 124, 111, 111, 190, 21, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 106, 95, 54, 123, 113, 111, 190, 21, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(25)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855059198'] = function(block) {
  let code = "base_action.action('four_front11')\n";
  return code;
}

Blockly.Blocks['1795855070553'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855070553",
      "message0": "four_front21",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855070553'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 183, 90, 91, 48, 129, 88, 111, 190, 21, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 125, 95, 110, 90, 111, 190, 21, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 113, 37, 156, 88, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 107, 100, 56, 124, 111, 111, 190, 21, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 右腿抬腿\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 106, 95, 54, 123, 113, 111, 190, 21, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- ad2\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 106, 93, 54, 123, 111, 111, 190, 21, 114, 87, 167, 44, 113, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 88, 71, 45, 107, 90, 111, 190, 21, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 183, 86, 110, 95, 100, 90, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(25)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855070553'] = function(block) {
  let code = "base_action.action('four_front21')\n";
  return code;
}

Blockly.Blocks['1795855076648'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855076648",
      "message0": "four_front31",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855076648'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 183, 90, 91, 48, 129, 88, 111, 190, 21, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 125, 95, 110, 90, 111, 190, 21, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 113, 37, 156, 88, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 107, 100, 56, 124, 111, 111, 190, 21, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 抬右腿\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 106, 95, 54, 123, 113, 111, 190, 21, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- ad2\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 106, 93, 54, 123, 111, 111, 190, 21, 114, 66, 143, 49, 111, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 88, 71, 45, 107, 90, 111, 190, 21, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 183, 86, 110, 95, 100, 90, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 113, 37, 156, 88, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\n\n\n-- 重心向左\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 107, 100, 56, 124, 111, 111, 190, 21, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 抬右腿\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 106, 95, 54, 123, 113, 111, 190, 21, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 停步2\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855076648'] = function(block) {
  let code = "base_action.action('four_front31')\n";
  return code;
}

Blockly.Blocks['1795855083654'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855083654",
      "message0": "four_front41",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855083654'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,65,75,80,75,65,30,30,30,65,75,80,75,65,0,0,0)\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 183, 90, 91, 48, 129, 88, 111, 190, 21, 94, 107, 146, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 125, 95, 110, 90, 111, 190, 21, 94, 107, 146, 76, 87, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 113, 37, 156, 88, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 107, 100, 56, 124, 111, 111, 190, 21, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 106, 95, 54, 123, 113, 111, 190, 21, 114, 75, 105, 95, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- ad2\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 106, 93, 54, 123, 111, 111, 190, 21, 114, 66, 143, 49, 111, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 88, 71, 45, 107, 90, 111, 190, 21, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 183, 86, 110, 95, 100, 90, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 86, 113, 37, 156, 88, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 107, 100, 56, 124, 111, 111, 190, 21, 112, 129, 155, 93, 110, 0, 0, 100)\nMOTOwait()\n\n\n-- 抬右腿\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 106, 95, 54, 123, 113, 111, 190, 21, 114, 75, 105, 90, 110, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 106, 93, 54, 123, 111, 111, 190, 21, 113, 66, 143, 49, 111, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 88, 71, 45, 107, 90, 111, 190, 21, 93, 100, 144, 76, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(40)\nMOTOmove19(93, 10, 183, 86, 110, 95, 100, 90, 111, 190, 21, 94, 107, 146, 77, 89, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855083654'] = function(block) {
  let code = "base_action.action('four_front41')\n";
  return code;
}

Blockly.Blocks['1795855026653'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855026653",
      "message0": "four_bigright1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855026653'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35,0,0,0)\nMOTOsetspeed(10)\nMOTOmove19(93, 10, 183, 103, 122, 78, 128, 102, 111, 190, 21, 104, 76, 119, 73, 103, 0, 0, 99)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 46, 89, 22, 148, 72, 111, 190, 21, 131, 61, 127, 64, 131, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93, 10, 183, 82, 85, 10, 159, 89, 111, 190, 21, 127, 52, 80, 93, 109, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 103, 122, 78, 128, 102, 111, 190, 21, 104, 76, 119, 73, 103, 0, 0, 99)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\n";
  return code;
}

Blockly.Python['1795855026653'] = function(block) {
  let code = "base_action.action('four_bigright1')\n";
  return code;
}

Blockly.Blocks['1795855134723'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855134723",
      "message0": "four_smallleft1",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855134723'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,45,65,65,65,65,30,30,30,45,65,65,65,65,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 100, 89, 55, 124, 100, 111, 190, 21, 102, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,85,95,85,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 95, 86, 53, 123, 89, 111, 190, 21, 121, 110, 145, 75, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(25)\nMOTOmove19(93, 10, 183, 95, 86, 53, 123, 99, 111, 190, 21, 108, 110, 146, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(25)\nMOTOmove19(93, 10, 183, 95, 89, 54, 124, 105, 111, 190, 21, 106, 110, 146, 76, 115, 0, 0, 100)\nMOTOwait()\nMOTOrigid16(20,20,20,85,85,95,85,85,20,20,20,85,55,55,55,85,0,0,0)\nMOTOrigid16(20,20,20,85,55,55,55,85,20,20,20,85,85,95,85,85,0,0,0)\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 100, 89, 55, 124, 100, 111, 190, 21, 100, 110, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855134723'] = function(block) {
  let code = "base_action.action('four_smallleft1')\n";
  return code;
}

Blockly.Blocks['1795855123729'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855123729",
      "message0": "four_rightturn301",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855123729'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,75,65,65,65,65,20,20,20,75,65,65,65,65,0,0,0)\nMOTOsetspeed(24)\nMOTOmove19(93, 10, 183, 95, 106, 55, 143, 95, 111, 190, 21, 105, 142, 145, 103, 105, 0, 0, 100)\nMOTOwait()\nDelayMs(200)\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 100, 90, 55, 127, 100, 111, 190, 21, 100, 110, 145, 73, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855123729'] = function(block) {
  let code = "base_action.action('four_rightturn301')\n";
  return code;
}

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

Blockly.Blocks['1795855101483'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855101483",
      "message0": "four_leftturn301",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855101483'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(20,20,20,75,65,65,65,65,30,20,20,65,75,65,65,65,0,0,0)\nMOTOsetspeed(24)\nMOTOmove19(93, 10, 183, 95, 67, 55, 102, 95, 111, 190, 21, 105, 85, 145, 56, 105, 0, 0, 100)\nMOTOwait()\nDelayMs(200)\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 100, 90, 55, 127, 100, 111, 190, 21, 100, 110, 145, 73, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855101483'] = function(block) {
  let code = "base_action.action('four_leftturn301')\n";
  return code;
}

Blockly.Blocks['1795855095103'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855095103",
      "message0": "four_leftturn101",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855095103'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(30,30,30,85,85,85,85,45,30,30,30,85,85,85,85,45,0,0,0)\nMOTOsetspeed(20)\nMOTOmove19(93, 10, 183, 96, 97, 55, 130, 96, 111, 190, 21, 101, 117, 145, 82, 103, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 96, 97, 55, 130, 103, 111, 190, 21, 101, 117, 145, 82, 107, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 100, 88, 55, 124, 100, 111, 190, 21, 100, 107, 135, 81, 104, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(15)\nMOTOmove19(93, 10, 183, 100, 93, 55, 124, 100, 111, 190, 21, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855095103'] = function(block) {
  let code = "base_action.action('four_leftturn101')\n";
  return code;
}

Blockly.Blocks['1795855421955'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855421955",
      "message0": "01",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": "#EDC611",
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855421955'] = function(block) {
  let code = "MOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\nMOTOsetspeed(30)\nMOTOmove19(93,30,100,100,93,55,124,100,110,170,100,100,107,145,76,100,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,56,115,65,127,150,51,78,110,141,101,142,81,50,153,122,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,30,171,57,142,150,48,66,110,160,32,143,60,50,151,140,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,49,166,47,154,142,47,62,110,160,39,156,45,57,153,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,163,47,154,142,47,62,110,160,31,156,45,57,153,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,163,47,154,142,47,62,110,190,40,156,45,57,153,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,163,57,140,150,69,62,110,190,40,138,85,50,152,139,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,163,97,107,150,59,99,110,190,40,99,96,50,144,98,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,183,98,102,77,115,98,111,190,21,99,99,123,86,98,0,0,100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855421955'] = function(block) {
  let code = "base_action.action('01')\n";
  return code;
}

Blockly.Blocks['1795855496894'] = {
  init: function() {
    this.jsonInit({
      "type": "1795855496894",
      "message0": "four_boxip",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": '#C643F1',
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795855496894'] = function(block) {
  let code = "MOTOsetspeed(30)\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,0,0)\nMOTOsetspeed(30)\nMOTOmove19(93, 30, 100, 100, 93, 55, 124, 100, 110, 170, 100, 100, 107, 145, 76, 100, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 56, 115, 65, 127, 150, 51, 78, 110, 141, 101, 142, 81, 50, 153, 122, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 30, 171, 57, 142, 150, 48, 66, 110, 160, 32, 143, 60, 50, 151, 140, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 49, 166, 47, 154, 142, 47, 62, 110, 160, 39, 156, 45, 57, 153, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 47, 154, 142, 47, 62, 110, 160, 31, 156, 45, 57, 153, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 47, 154, 142, 47, 62, 110, 190, 40, 156, 45, 57, 153, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 57, 140, 150, 69, 62, 110, 190, 40, 138, 85, 50, 152, 139, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 163, 97, 107, 150, 59, 99, 110, 190, 40, 99, 96, 50, 144, 98, 0, 0, 100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93, 10, 183, 98, 102, 77, 115, 98, 111, 190, 21, 99, 99, 123, 86, 98, 0, 0, 100)\nMOTOwait()\n";
  return code;
}

Blockly.Python['1795855496894'] = function(block) {
  let code = "base_action.action('four_boxip')\n";
  return code;
}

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

Blockly.Blocks['1795868680395'] = {
  init: function() {
    this.jsonInit({
      "type": "1795868680395",
      "message0": "one_bigright2",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": "#EDC611",
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795868680395'] = function(block) {
  let code = "MOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35)\nMOTOsetspeed(10)\nMOTOmove19(64,18,180,103,122,78,128,102,140,184,25,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(64,18,180,46,89,22,148,72,140,184,25,130,99,142,71,131,0,0,100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(64,18,180,82,85,10,159,89,140,184,25,127,52,80,93,109,0,0,100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\nMOTOsetspeed(30)\nMOTOmove19(64,18,180,103,122,78,128,102,140,184,25,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\n";
  return code;
}

Blockly.Python['1795868680395'] = function(block) {
  let code = "base_action.action('one_bigright2')\n";
  return code;
}

Blockly.Blocks['1795869020162'] = {
  init: function() {
    this.jsonInit({
      "type": "1795869020162",
      "message0": "one_bigright3",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": "#EDC611",
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795869020162'] = function(block) {
  let code = "MOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35)\nMOTOsetspeed(10)\nMOTOmove19(64,18,180,103,122,78,128,102,140,184,25,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(64,18,180,46,89,22,148,72,140,184,25,127,91,142,70,132,0,0,100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(64,18,180,82,85,10,159,89,140,184,25,127,52,80,93,109,0,0,100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\nMOTOsetspeed(30)\nMOTOmove19(64,18,180,103,122,78,128,102,140,184,25,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\n";
  return code;
}

Blockly.Python['1795869020162'] = function(block) {
  let code = "base_action.action('one_bigright3')\n";
  return code;
}

Blockly.Blocks['1795869140265'] = {
  init: function() {
    this.jsonInit({
      "type": "1795869140265",
      "message0": "four_bigright3",
      "previousStatement": "motion_block",
      "nextStatement": "motion_block",
      "colour": "#EDC611",
      "toolip": "",
      "helpUrl": ""
    });
  }
};

Blockly.Lua['1795869140265'] = function(block) {
  let code = "MOTOrigid16(20,20,20,65,55,55,55,35,20,20,20,65,85,95,85,35)\nMOTOsetspeed(10)\nMOTOmove19(93,10,183,103,122,78,128,102,111,190,21,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,183,46,89,22,148,72,111,190,21,130,99,142,71,131,0,0,100)\nMOTOwait()\nMOTOsetspeed(30)\nMOTOmove19(93,10,183,46,89,22,148,72,111,190,21,127,91,142,70,132,0,0,100)\nMOTOwait()\nMOTOsetspeed(45)\nMOTOmove19(93,10,183,82,85,10,159,89,111,190,21,127,52,80,93,109,0,0,100)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\nMOTOsetspeed(30)\nMOTOmove19(93,10,183,103,122,78,128,102,111,190,21,104,76,119,73,103,0,0,99)\nMOTOwait()\nMOTOrigid16(40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40)\n";
  return code;
}

Blockly.Python['1795869140265'] = function(block) {
  let code = "base_action.action('four_bigright3')\n";
  return code;
}

