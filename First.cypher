CREATE (n:Person {name : "Elsa" , age : 21});
MATCH (n) RETURN COUNT(n);
MATCH (n) RETURN LABELS(n);

CREATE (n:Person { name : $NAME , age : 33}) RETURN n;


MATCH (n:Person { name : $NAME , age : 33}) SET n.name = "Huya";
MATCH (n:Person { name : "Huya" , age : 33}) RETURN *;

RETURN $age , $NAME;



CREATE (n:Animal {name : "Wrlit" , age : 1});

MATCH (N) RETURN N;