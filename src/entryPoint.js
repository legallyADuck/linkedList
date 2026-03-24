import "./styles.css";
import { greeting } from "./greeting.js";

console.log(greeting);

class LinkedList {
  constructor() {
    this.childrenNode = null;
  }

  static getTail(node) {
    if (!node.childrenNode) return node;
    return this.getTail(node.childrenNode);
  }

  static getSize(node, i = 0) {
    if (!node.childrenNode) return i;
    i++;
    return this.getSize(node.childrenNode, i);
  }

  static getMatchingIndex(node, i) {
    if (i === 0) return node; // return val by the index
    if (!node) return undefined;
    i--;
    return this.getMatchingIndex(node.childrenNode, i);
  }

  static getMatchingValue(node, value) {
    if (value === node.value) return true;
    if (!node.childrenNode) return false;
    return this.getMatchingValue(node.childrenNode, value);
  }

  static getMatchingValueByIndex(node, value, i = 0) {
    if (value === node.value) return i;
    if (!node.childrenNode) return -1;
    i++;
    return this.getMatchingValueByIndex(node.childrenNode, value, i);
  }

  static getStrings(node, str = "") {
    if (node.value === undefined && !node.childrenNode) return str;

    if ((!node.childrenNode)) {
      str += `(${node.value}) --> null`;
      return str;
    }

    if (node.value != undefined) str += `(${node.value}) --> `;
    
    return this.getStrings(node.childrenNode, str);
  }

  append(value) {
    let tail = LinkedList.getTail(this);
    tail.childrenNode = new Node(value);
  }

  preappend(value) {
    // creates a new head
    const oldHead = this.childrenNode;
    this.childrenNode = new Node(value);
    this.childrenNode.childrenNode = oldHead;
  }

  pop() {
    const head = this.childrenNode;
    if (!head) return undefined;
    const nodeNextToHead = this.childrenNode.childrenNode;
    this.childrenNode = nodeNextToHead;
    return head;
  }

  size() {
    return LinkedList.getSize(this);
  }

  at(index) {
    return LinkedList.getMatchingIndex(this, index);
  }

  contains(value) {
    return LinkedList.getMatchingValue(this, value);
  }

  findIndex(value) {
    return LinkedList.getMatchingValueByIndex(this, value);
  }

  toString() {
    return LinkedList.getStrings(this);
  }

  head() {
    return this.childrenNode; // no need for static method
  }

  tail() {
    let tailValue = LinkedList.getTail(this).value;
    if (!tailValue) return undefined;
    else return tailValue;
  }
}

class Node {
  constructor(value) {
    this.value = value;
    this.childrenNode = null;
  }
}

export const namesWithH = new LinkedList();
namesWithH.append("hermione");
namesWithH.append("hagrid");
namesWithH.preappend("harry");

console.log(namesWithH.size());
console.log(namesWithH.head());
console.log(namesWithH.at(200));
console.log(namesWithH.pop());
console.log(namesWithH.contains("hagrid"));
console.log(namesWithH.findIndex("hagrid"));
console.log(namesWithH.toString());
console.log(namesWithH);
