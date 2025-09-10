// IMPORT AREA
import React, { useState } from 'react'

// FUNCTION DEFINACTION AREA
export default function BusinessListing() {
    //2.1 HOOK VARIABLE
    const [businessList,setBusinessList] = useState([{name:"An item"},{name:"A second item"},{name:"A third item"},{name:"A fourth item"},{name:"And a fifth one"}]);

    //2.2 FUNCTION DEFENATION AREA


    //2.3 RETURN STATEMENT
  return (
      <div>
        <ul class="list-group">
                <li class="list-group-item">An item</li>
                <li class="list-group-item">A second item</li>
                <li class="list-group-item">A third item</li>
                <li class="list-group-item">A fourth item</li>
                <li class="list-group-item">And a fifth one</li>
        </ul>  
    </div>
  )
}
