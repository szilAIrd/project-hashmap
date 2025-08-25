


class HashMap{
    constructor(){
        this.loadFactor = 0.75;
        this.buckets = new Array(16)
        this.capacity = this.buckets.length;
    }

    checkIndex(index){
        // A method to check whether the index to be accessed is valid: for exmaple if the buckets length is 16, then accessing at index 34 throws an error
        // This can be called in other methods such as set, etc.
        if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
          }
          
    }

    hash(key){
        let hashCode = 0;
      
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i))%16;
        }

        return hashCode;
    }

    set(key,value){
        // Calculate Hash code
        let hashCode = this.hash(key)

    // Check if more buckets needed
    // Count non empty buckets
        let nonEmpty = ()=>{
            let i = 0;
            let cntNonEmpty = 0;
            while(i<this.buckets.length){
                if(this.buckets.length.hasOwnProperty(i)){
                    cntNonEmpty++;
                }
            }
            return cntNonEmpty
        }

        let cntNonEmpty = nonEmpty()
        
        let ratio = cntNonEmpty/this.buckets.length

        // if ratio of size of buckets array and the taken buckets is higher than the loading factor 

        if(ratio>this.loadFactor){
            let tempBuckets = this.buckets
            this.buckets = new Array(this.buckets.length*2);
            // copy old elements in the new buckets
            let i = 0;
            while(i<tempBuckets.length){
                this.buckets[i]=tempBuckets[i];
                i++
            }
        }
        // create a new array double the size of the orginal and copy the old elements into the new buckets array
    

    // Check if it is empty
        // if empty: insert LinkedList with the data
        if(this.buckets.hasOwnProperty(hashCode)==false){
            this.buckets[hashCode] = new LinkedList;
            this.buckets[hashCode].prepend(key,value)
        } 
        else{
            // if the element is not empty we need to check if the key is already stored: iterate through the linked list and check if key is present
            if (this.buckets[hashCode].contains(key)){
                console.log('The key is already stored')
            }
            else{
                this.buckets[hashCode].append(key,value)
            }
        }
    }



}

let map = new HashMap()

// Linked List
class Node{
    constructor(key=null,value=null, nextNode=null){
        this.key = key;
        this.value = value;
        this.nextNode = nextNode;
    }
}

class LinkedList{
    constructor(){
        this.head = null;
        // this.tail = null;
        // this.length = null
    }

    append(key,value){
        // when we add a new element we need the last element, 
        // create new node, update old tail pointer to new node, set new node as new tail,
        let newNode = new Node(key,value, null)
        newNode.key = key;
        newNode.value = value;
        newNode.nextNode = null;
        // get first Node which is the head
        let curNode = this.head
        // look until curNode is found with nextNode = null

        // if nextNode is null we found the lastNode: update lastNode
        while(curNode.nextNode!=null){
            curNode=curNode.nextNode
            // console.log(curNode)
        }
        let lastNode = curNode;
        lastNode.nextNode=newNode
        // this.tail = newNode;
    }

    prepend(key,value){
        let newNode = new Node(key,value)
        // the head node is the node which no node points to, so check get all node names and get all pointers. Find which name has no pinter to, that is the head
        newNode.nextNode=this.head
        this.head = newNode;
    }

    contains(key){
        // Get head node
        let curNode = this.head;
        // Check if node has key
        // if yes: return true
        //  if not move on to next node
        let checkDone = false
        while(checkDone==false){
            if (curNode.key == key){
                checkDone = true
                return true
            }
            else if(curNode.nextNode==null && curNode.key != key){
                alert('The key is not stored yet')
                checkDone = true
            }

            curNode = curNode.nextNode
        }
        
    }

    size(){
        if(this.head==null){
            console.log('There are no nodes')
        }
        else{
            let i = 1;
        let curNode = this.head.nextNode
        while(curNode.nextNode!=null){
            curNode=curNode.nextNode
        i++
        }
        
        console.log(`There are ${i} nodes`)
        }
        

    }

    head(){
        console.log(this.head)
    }

    tail(){
        console.log(this.tail)
    }


}

function printNodes(list){
    let curNode = list.head
        // look until curNode is found with nextNode = null
    console.log('The head node is',list.head.value)
        // if nextNode is null we found the lastNode: update lastNode
        while(curNode.nextNode!=null){
            curNode=curNode.nextNode
            console.log('The next node is:',curNode.value)

        }
        let lastNode = curNode
        console.log('The tail node is', lastNode.value)
}

let hashMap = new HashMap()
hashMap.set('apple', 'red')
hashMap.set('apple', 'red')
hashMap.set('orange', 'orange')

// hashMap.set('apple', 'red')

printNodes(hashMap.buckets[hashMap.hash('apple')])
console.log(hashMap.buckets)


