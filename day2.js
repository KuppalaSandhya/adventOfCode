const dbg = (x) => {
  console.log(x);
  return x;
};

const add = (machine) => {
  const {memory, pointer, isHalt} = machine;
  const [src1, src2, target] = memory.slice(pointer + 1, pointer + 4);
  memory[target] = memory[src1] + memory[src2];

  return {memory, pointer: pointer + 4, isHalt};
};

const multiply = (machine) => {
  const {memory, pointer, isHalt} = machine;
  const [src1, src2, target] = memory.slice(pointer + 1, pointer + 4);
  memory[target] = memory[src1] * memory[src2];

  return {memory, pointer: pointer + 4, isHalt};
};

const halt = (machine) => {
  return {...machine, isHalt: true};
};

const execute = (ip) => {
  let machine = {
    pointer: 0,
    memory: ip,
    isHalt: false,
  };

  const instructions = {
    1: add,
    2: multiply,
    99: halt,
  };

  while (!machine.isHalt) {
    const operation = instructions[machine.memory[machine.pointer]];
    if (operation === undefined) return machine.memory[0];
    machine = operation(machine);
  }

  return machine.memory[0];
};

const programAlarm = (ip) => {
  ip[1] = 12;
  ip[2] = 2;
  return ip;
};

const ip = [
  1, 0, 0, 3, 1, 1, 2, 3, 1, 3, 4, 3, 1, 5, 0, 3, 2, 13, 1, 19, 1, 10, 19, 23,
  1, 6, 23, 27, 1, 5, 27, 31, 1, 10, 31, 35, 2, 10, 35, 39, 1, 39, 5, 43, 2, 43,
  6, 47, 2, 9, 47, 51, 1, 51, 5, 55, 1, 5, 55, 59, 2, 10, 59, 63, 1, 5, 63, 67,
  1, 67, 10, 71, 2, 6, 71, 75, 2, 6, 75, 79, 1, 5, 79, 83, 2, 6, 83, 87, 2, 13,
  87, 91, 1, 91, 6, 95, 2, 13, 95, 99, 1, 99, 5, 103, 2, 103, 10, 107, 1, 9,
  107, 111, 1, 111, 6, 115, 1, 115, 2, 119, 1, 119, 10, 0, 99, 2, 14, 0, 0,
];

// part1
console.log(execute(programAlarm(ip)));

// part2
const findNum = (ip) => {
  for (let i = 0; i < 100; i++) {
    ip[1] = i;
    for (let j = 0; j < 100; j++) {
      ip[2] = j;
      if (execute([...ip]) === 19690720) return {i, j};
    }
  }
};

console.log(findNum(ip));
