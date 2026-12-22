"use strict";

import { Element } from "easy";

import DragDiv from "./view/div/drag";
import DropDiv from "./view/div/drop";

export default class View extends Element {
  dragCustomHandler = (event, element) => {
    console.log("drag")
  }

  stopDragCustomHandler = (event, element, dropElement, aborted, done) => {
    console.log(`...stop drag ${aborted}`)

    done();
  }

  startDragCustomHandler = (event, element) => {
    console.log("start drag...")
  }

  childElements() {
    const references = [
      "drop-div"
    ];

    return ([

      <DropDiv/>,
      <DragDiv onCustopmDrag={this.dragCustomHandler} onCustomStopDrag={this.stopDragCustomHandler} onCustomStartDrag={this.startDragCustomHandler} references={references} />

    ]);
  }

  static tagName = "div";

  static defaultProperties = {
    className: "view"
  };
}
