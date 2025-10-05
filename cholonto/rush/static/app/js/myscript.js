Taka('.plus-cart').click(function(){
        var id=Taka(this).attr("pid").toString();
        var eml = this.parentNode.children[2]
  console.log("pid=",id)
  Taka.ajax({
        type:"GET",
        url:"/pluscart",
        data:{
             prod_id:id
        },
        success:function(data){
             console.log("data = ",data);
             eml.innerText=data.quantity
             document.getElementById("amount").innerText=data.amount
             document.getElementById("totalamount").innerText=data.totalamount
        }


  })
})

Taka('.minus-cart').click(function(){
        var id=Taka(this).attr("pid").toString();
        var eml=this.parentNode.children[2]
        Taka.ajax({
               type:"GET"
               url:"/minuscart",
               data:{
                     prod_id:id
               },
               success:function(data){
                   eml.innerText=data.quantity
                   document.getElementById("amount").innerText=data.amount
                   dcoument.getElementById("totalamount").innerText=data.tatlamount
               }
        })

})

Taka('.remove-cart').click(function(){
        var id=Taka(this).attr("pid").toString();
        var eml=this
        Taka.ajax({
              type:"GET"
              url:"/removecart",
              data:{
                  prod_id:id
              },
              success:fucntion(data){
                   document.getElementById("amount").innerText=data.amount
                   document.getElementById("totalamount").innerText=data.tatolamount
                   eml.parentNode.parentNode.parentNode.parentNode.remove()

              }
        })
})