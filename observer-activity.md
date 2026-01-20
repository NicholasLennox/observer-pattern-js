## Activity: Traffic Light Observer

### Context

A traffic light changes state over time:

```
green → yellow → red → green ...
```

We want other parts of the program to be **notified** when the light changes — without the traffic light needing to know what those parts are.

## Task

Implement a `TrafficLight` subject that notifies an observer whenever its state changes.

### Core Requirements

1. Create a class `TrafficLight` (this is your **Subject**).
2. Implement `subscribe(observer)`, `unsubscribe(observer)`, and `notify(event)` using the template shown in class.
3. Add a method `next()` that moves to the next state:

```
green → yellow → red → green ...
```

4. Each time `next()` is called, create an event object and notify the observer.

Use this event shape:

```js
{
  type: "light_changed",
  value: "green",      // or "yellow" or "red"
  timestamp: "..."     // ISO string
}
```

5. Create **one observer** class:

### `PedestrianSignal` (Observer)

It must implement `update(event)` and print:

* `"WALK"` when `event.value` is `"red"`
* `"DON'T WALK"` otherwise

6. In `index.js`, demonstrate that calling `next()` triggers the observer.

## Bonus

Add a second observer:

### `ConsoleLogger` (Observer)

Implements `update(event)` and prints the full event object.

Then:

* subscribe both observers
* verify both are notified from the same `TrafficLight`
* unsubscribe one and verify only the remaining one reacts

## Self-Assessment

* ⬜ I can explain what the **subject** is responsible for
* ⬜ I can implement an observer with `update(event)`
* ⬜ I understand how `next()` triggers `notify(event)`
* ⬜ (Bonus) I can plug in a second observer without changing `TrafficLight`
