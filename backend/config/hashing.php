<?php
//Ni tempat kita hash password kita hehe hoho tapi cam takde function since no account system pun
return [


    'driver' => 'bcrypt',



    'bcrypt' => [
        'rounds' => env('BCRYPT_ROUNDS', 10),
    ],

    'argon' => [
        'memory' => 65536,
        'threads' => 1,
        'time' => 4,
    ],

];
