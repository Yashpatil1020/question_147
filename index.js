var invertTree = function(root) {
    if(root===null){
        return null;
    }
    let queue=[];
    queue.push(root);
    while(queue.length>0){
        let curr=queue.shift();
        let temp=curr.left;
        curr.left=curr.right;
        curr.right=temp;
        if(curr.left!==null){
            queue.push(curr.left);
        }
        if(curr.right!==null){
            queue.push(curr.right);
        }
    }
    return root;
};