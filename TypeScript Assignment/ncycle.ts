class NCycle<T> {
  status: "started" | "stopped" = "stopped";

  make: T | T[];
  model: T | T[];
  wheels: number;

  constructor(make: T | T[], model: T | T[], wheels: number) {
    this.make = make;
    this.model = model;
    this.wheels = wheels;
  }

  start(): void {
    this.status = "started";
  }

  stop(): void {
    this.status = "stopped";
  }

  print(index: number = 0): void {
  const make = this.make;
  const model = this.model;
  

  if (!Array.isArray(make) && !Array.isArray(model)) {
    console.log(`This is a ${make} ${model} NCycle.`);
    return;
  }

  if (
    Array.isArray(make) &&
    Array.isArray(model) &&
    make[index] !== undefined &&
    model[index] !== undefined
  ) {
    console.log(
      `This NCycle has a ${make[index]} ${model[index]} at ${index}.`
    );
    return;
  }

  console.log("This NCycle was not created properly.");
}
  printAll(): void {
  const make = this.make;
  const model = this.model;

  if (!Array.isArray(make) && !Array.isArray(model)) {
    console.log(`This is a ${make} ${model} NCycle.`);
    return;
  }

  if (Array.isArray(make) && Array.isArray(model)) {
    const length = Math.min(make.length, model.length);

    for (let i = 0; i < length; i++) {
      console.log(
        `This NCycle has a ${make[i]} ${model[i]} at ${i}.`
      );
    }
    return;
  }

  console.log("This NCycle was not created properly.");
  }