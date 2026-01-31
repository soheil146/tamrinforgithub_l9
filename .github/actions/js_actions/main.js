const core = require('@actions/core');
const github = require('@actions/github');
const exec = require('@actions/exec');

async function run() {
  try {
    const num1Input = core.getInput('number1');
    const num2Input = core.getInput('number2');
    const num1 = Number(num1Input);
    const num2 = Number(num2Input);
    if (isNaN(num1) || isNaN(num2)) {
      core.setFailed('Inputs must be valid numbers');
      return;
    }
    const sum = num1 + num2;
    core.notice(`number1: ${num1}`);
    core.notice(`number2: ${num2}`);
    core.notice(`sum: ${sum}`);

    core.setOutput('result', sum.toString());
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();