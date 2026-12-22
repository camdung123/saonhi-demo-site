/**
 * Created by Nofear on 3/14/2019.
 */

(function () {
    cc.TabView = cc.Class({
        "extends": cc.Component,
        properties: {
            nodeContent: cc.Node,

            nodeGiftcode: [cc.Node],
            nodeMomo: [cc.Node],
            nodeThecao: [cc.Node],
            nodeCodepay: [cc.Node],
			nodeSnganhang: [cc.Node],

            btnCodepay: cc.Button,
            btnThecao: cc.Button,
            btnGiftcode: cc.Button,
            btnMomo: cc.Button,
			btnNganhang: cc.Button,
        },

        selectTabClicked: function (event, data) {
            this.btnCodepay.interactable = true;
            this.btnThecao.interactable = true;
            this.btnGiftcode.interactable = true;
            this.btnMomo.interactable = true;
			this.btnNganhang.interactable = true;

            switch (data.toString()) {
                case 'codepay':
				    this.nodeThecao.forEach(function (node) {
                        if (node)
                            node.active = false;
                    }); 
				    this.nodeSnganhang.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });
					 this.nodeGiftcode.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });   
				    this.nodeMomo.forEach(function (node) {
                        if (node)
                            node.active = false;
                    }); 
                    this.nodeCodepay.forEach(function (node) {
                        if (node)
                            node.active = true;
                    });                
                    this.btnCodepay.interactable = false;
                    break;
                case 'momo':
				     this.nodeThecao.forEach(function (node) {
                        if (node)
                            node.active = false;
                    }); 
                    this.nodeSnganhang.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });
                    this.nodeCodepay.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });     
                    this.nodeGiftcode.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });              
                    this.nodeMomo.forEach(function (node) {
                        if (node)
                            node.active = true;
                    });                
                    this.btnMomo.interactable = false;
                    break;
                case 'thecao':
			     	this.nodeMomo.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });  
                    this.nodeSnganhang.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });
                    this.nodeCodepay.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });     
                    this.nodeGiftcode.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });                            
                    this.nodeThecao.forEach(function (node) {
                        if (node)
                            node.active = true;
                    });
                    this.btnThecao.interactable = false;
                    break;
                case 'giftcode':
				     this.nodeMomo.forEach(function (node) {
                        if (node)
                            node.active = false;
                    }); 
				     this.nodeThecao.forEach(function (node) {
                        if (node)
                            node.active = false;
                    }); 					
                    this.nodeSnganhang.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });
                    this.nodeCodepay.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });     
                    this.nodeGiftcode.forEach(function (node) {
                        if (node)
                            node.active = true;
                    });                       
                    this.btnGiftcode.interactable = false;
                    break;
				case 'nganhang':
				    this.nodeMomo.forEach(function (node) {
                        if (node)
                            node.active = false;
                    }); 
                    this.nodeCodepay.forEach(function (node) {
                        if (node)
                            node.active = false;
                    });  
                    this.nodeGiftcode.forEach(function (node) {
                        if (node)
                            node.active = false;
                    }); 
                    this.nodeThecao.forEach(function (node) {
                        if (node)
                            node.active = false;
                    }); 					
                    this.nodeSnganhang.forEach(function (node) {
                        if (node)
                            node.active = true;
                    });
                    this.btnNganhang.interactable = false;
                    break;
            }

            // var self = this;
            // setTimeout(function () {
            //     self.nodeLayoutEvent.x = (-self.nodeContent.width) + 35;
            //     self.nodeLayoutJackpot.x = (-self.nodeContent.width);
            // }, 15);

        },

    });
}).call(this);
